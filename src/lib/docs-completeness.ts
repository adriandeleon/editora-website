// Build-time guard: every Markdown file of every served docs version must be in
// its content collection, or the build fails.
//
// The pages are generated from the collections, not from the folders, so an
// entry missing from a collection is a page silently missing from the site (a
// 404 for the app's deep links into that version). Astro 5's content sync could
// drop the tail of a collection on a slow machine (see scripts/patch-astro.mjs);
// this check makes sure no such build is ever deployed, whatever the cause.
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import type { DocVersion } from "./doc-versions";

/** Markdown files under `dir`, as root-relative POSIX paths (what entry.filePath holds). */
function markdownFiles(root: string, dir: string): string[] {
  const files: string[] = [];
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const path = join(d, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name.endsWith(".md")) files.push(relative(root, path).split(sep).join("/"));
    }
  };
  walk(dir);
  return files;
}

type Entry = { id: string; filePath?: string };

/**
 * Throws, naming each missing file, when a served version (the current docs and
 * every archived version in doc-versions.ts) has fewer collection entries than
 * its folder holds Markdown files.
 */
export function assertDocsComplete(
  versions: DocVersion[],
  live: Entry[],
  archive: Entry[],
  root: string = process.cwd(),
): void {
  const loaded = new Set([...live, ...archive].map((e) => e.filePath));
  const problems: string[] = [];

  for (const v of versions) {
    const dir = v.archive === null ? "src/content/docs" : `src/content/docs-archive/${v.archive}`;
    let files: string[];
    try {
      files = markdownFiles(root, join(root, dir));
    } catch (err) {
      problems.push(`${v.version}: cannot read ${dir} (${(err as Error).message})`);
      continue;
    }
    if (files.length === 0) {
      problems.push(`${v.version}: ${dir} holds no Markdown files`);
      continue;
    }
    const missing = files.filter((f) => !loaded.has(f));
    if (missing.length > 0) {
      const shown = missing.slice(0, 10).join(", ");
      const more = missing.length > 10 ? ` and ${missing.length - 10} more` : "";
      problems.push(
        `${v.version}: ${files.length - missing.length} of ${files.length} files in ${dir} are in the collection; missing ${shown}${more}`,
      );
    }
  }

  if (problems.length > 0) {
    throw new Error(
      "Docs content collections are incomplete, so their pages would be missing from the site:\n  " +
        problems.join("\n  ") +
        "\nThe content sync dropped entries. Delete node_modules/.astro and build again; if it recurs, " +
        "check that scripts/patch-astro.mjs ran (npm install) or that Astro still fixes the data store write race.",
    );
  }
}
