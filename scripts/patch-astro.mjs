// Fixes a race in Astro 5's content data store that can silently drop
// collection entries from a build. Runs on `npm install` / `npm ci`
// (package.json "postinstall").
//
// The bug (astro 5.x, dist/content/mutable-data-store.js; fixed upstream in
// Astro 6.0, whose writeToDisk() re-serializes queued writes): the store is
// saved to node_modules/.astro/data-store.json 500 ms after the last change.
// When the content sync pauses for longer than that (a slow CI runner), a save
// of the half-synced store starts. If the final save is asked for while that
// one is still writing, #writeFileAtomic() only flags the file as "pending" and
// returns, and the retry then writes the data of the FIRST call, the half-synced
// store, again. waitUntilSaveComplete() does not wait for it either. The build
// then reads the half-synced file: every entry after the point where the sync
// paused is missing, with no warning. CI run 46650903248 (first attempt) lost
// 21 of the 0.28.0 pages and all of 0.29.0 and 0.9.10 that way: the tail of the
// docsArchive collection in file order.
//
// The patch gives each file one write chain: a write asked for while another is
// running replaces the data still to be written, and every caller waits until
// the newest data is on disk. src/lib/docs-completeness.ts still checks the
// result, so a regression fails the build instead of shipping a site with
// missing pages.
//
// Drop this script (and the postinstall entry) after moving to Astro 6+.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const MARKER = "patched by editora-website scripts/patch-astro.mjs";

let pkgPath;
try {
  pkgPath = require.resolve("astro/package.json");
} catch {
  console.log("patch-astro: astro is not installed, nothing to patch");
  process.exit(0);
}
const { version } = JSON.parse(readFileSync(pkgPath, "utf8"));
if (Number(version.split(".")[0]) >= 6) {
  console.log(`patch-astro: astro ${version} has the data store fix, nothing to patch (remove this script)`);
  process.exit(0);
}

const file = join(dirname(pkgPath), "dist/content/mutable-data-store.js");
let src = readFileSync(file, "utf8");
if (src.includes(MARKER)) {
  console.log(`patch-astro: astro ${version} data store already patched`);
  process.exit(0);
}

// The whole #writing/#pending + #writeFileAtomic block, up to scopedStore().
const writerBlock = /  #writing = \/\* @__PURE__ \*\/ new Set\(\);\n  #pending = \/\* @__PURE__ \*\/ new Set\(\);\n  async #writeFileAtomic\(filePath, data, depth = 0\) \{[\s\S]*?\n  \}\n(?=  scopedStore\(collectionName\) \{)/;
const writeToDiskHead = `  async writeToDisk() {
    if (!this.#dirty) {
      return;
    }`;

if (!writerBlock.test(src) || !src.includes(writeToDiskHead)) {
  console.error(
    `patch-astro: astro ${version}'s ${file} no longer has the code this patch replaces.\n` +
      "Check whether this Astro release fixes the data store write race (see the comment at the top of\n" +
      "scripts/patch-astro.mjs); if it does, remove the script and its postinstall entry, else update it.",
  );
  process.exit(1);
}

src = src.replace(
  writerBlock,
  `  // ${MARKER}: one write chain per file. A write asked
  // for while one is running replaces the data still to be written (instead of
  // re-writing the running write's older data), and every caller waits until
  // the newest data is on disk.
  #fileWrites = /* @__PURE__ */ new Map();
  #writeFileAtomic(filePath, data) {
    const fileKey = filePath.toString();
    const running = this.#fileWrites.get(fileKey);
    if (running) {
      running.next = data;
      return running.done;
    }
    const chain = { next: data, done: void 0 };
    chain.done = (async () => {
      const tempFile = filePath instanceof URL ? new URL(\`\${filePath.href}.tmp\`) : \`\${filePath}.tmp\`;
      try {
        while (chain.next !== void 0) {
          const next = chain.next;
          chain.next = void 0;
          const oldData = await fs.readFile(filePath, "utf-8").catch(() => "");
          if (oldData === next) {
            continue;
          }
          await fs.writeFile(tempFile, next);
          await fs.rename(tempFile, filePath);
        }
      } finally {
        this.#fileWrites.delete(fileKey);
      }
    })();
    this.#fileWrites.set(fileKey, chain);
    return chain.done;
  }
`,
);
src = src.replace(
  writeToDiskHead,
  `  async writeToDisk() {
    if (!this.#dirty) {
      // Nothing new, but a write of the latest data may still be running.
      if (this.#file) {
        await this.#fileWrites.get(this.#file.toString())?.done;
      }
      return;
    }`,
);
writeFileSync(file, src);
console.log(`patch-astro: patched the data store write race in astro ${version}`);
