// Reports the state of the site's translations (docs/i18n-design.md):
//
// - interface strings (src/i18n/strings/<lang>/<section>.ts) against the
//   English ones: keys a language lacks (shown in English on its pages), keys
//   English no longer has, strings whose {placeholders} or HTML tags differ
//   from the English, and plural blocks ({count, plural, one {…} other {…}},
//   see src/i18n/fmt.ts) that are malformed or lack a form the language needs;
// - feature pages (src/content/features-i18n/<lang>/<slug>.md): features a
//   language lacks (shown in English), translations of features that no longer
//   exist, and stale ones, whose `source:` is not the SHA-1 (first 12 hex
//   digits) of the English page as it is now. After retranslating a page, set
//   its source to `sha1sum src/content/features/<slug>.md | cut -c1-12`.
//
// It only reports: an out-of-date translation is better than none. Pass
// --strict to exit non-zero on any finding (for a release check).
//
//   node scripts/check-i18n.mjs [--strict] [--lang de]
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { build } from "esbuild";

const root = resolve(new URL("..", import.meta.url).pathname);
const args = process.argv.slice(2);
const strict = args.includes("--strict");
const only = args.includes("--lang") ? args[args.indexOf("--lang") + 1] : null;

// Loads a TypeScript module (and what it imports) through esbuild.
async function load(file) {
  const out = await build({
    entryPoints: [file],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  const code = out.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}

const { LANGS, DEFAULT_LANG } = await load(join(root, "src/i18n/locales.ts"));
const langs = Object.keys(LANGS).filter((l) => l !== DEFAULT_LANG && (!only || l === only));

const flatten = (o, pre = "", out = new Map()) => {
  if (typeof o === "string") out.set(pre, o);
  else if (o && typeof o === "object")
    for (const [k, v] of Object.entries(o)) flatten(v, pre ? `${pre}.${k}` : k, out);
  return out;
};
const { parsePlural } = await load(join(root, "src/i18n/fmt.ts"));

// The plural blocks in a string, and the placeholder names it uses (a plural
// block's name, the placeholders inside its forms, and plain {name}s).
function scan(str, names = new Set(), blocks = []) {
  let i = 0;
  for (let at = str.indexOf("{"); at >= 0; at = str.indexOf("{", i)) {
    const p = parsePlural(str, at);
    if (p) {
      names.add(p.name);
      blocks.push(p);
      for (const f of Object.values(p.forms)) scan(f, names, blocks);
      i = p.end;
    } else {
      const m = /^\{(\w+)\}/.exec(str.slice(at));
      if (m) names.add(m[1]);
      else if (/^\{\w+,\s*plural\b/.test(str.slice(at))) blocks.push({ broken: true });
      i = at + 1;
    }
  }
  return { names, blocks };
}
const placeholders = (s) => [...scan(s).names].sort().join(",");
// What is wrong with a string's plural blocks for `lang`: every form the
// language's integers use (Intl.PluralRules) must be there, plus `other`.
function pluralProblems(str, lang) {
  const needed = new Intl.PluralRules(LANGS[lang].tag).resolvedOptions().pluralCategories;
  const out = [];
  for (const b of scan(str).blocks) {
    if (b.broken) { out.push("a malformed plural block"); continue; }
    const have = Object.keys(b.forms);
    const unknown = have.filter((k) => !/^=\d+$/.test(k) && !needed.includes(k));
    const lacking = needed.filter((k) => !have.includes(k));
    if (unknown.length) out.push(`{${b.name}} has forms ${lang} does not use: ${unknown.join(", ")}`);
    if (lacking.length) out.push(`{${b.name}} lacks the forms ${lacking.join(", ")}`);
  }
  return out;
}
// Placeholders a translation may write out itself instead (their comments in
// src/i18n/strings/en/ say so): the benchmark machine's English name.
const OPTIONAL = { "speed.asOf": ["machine"], "speed.asOfStale": ["machine"] };
const without = (list, drop) => list.split(",").filter((p) => p && !drop.includes(p)).join(",");
const tags = (s) => [...s.matchAll(/<\/?([a-z][a-z0-9]*)\b/gi)].map((m) => m[1].toLowerCase()).sort().join(",");

let findings = 0;
const report = (lang, what, items) => {
  if (!items.length) return;
  findings += items.length;
  console.log(`  ${what} (${items.length}):`);
  for (const i of items.slice(0, 40)) console.log(`    ${i}`);
  if (items.length > 40) console.log(`    … and ${items.length - 40} more`);
};

// Interface strings.
const stringsDir = join(root, "src/i18n/strings");
const sections = readdirSync(join(stringsDir, "en"))
  .filter((f) => f.endsWith(".ts") && f !== "index.ts")
  .map((f) => f.slice(0, -3));
const english = new Map();
for (const s of sections) english.set(s, flatten((await load(join(stringsDir, "en", `${s}.ts`))).default));
const enKeys = [...english.values()].reduce((n, m) => n + m.size, 0);

// Feature pages.
const featuresDir = join(root, "src/content/features");
const sha = (file) => createHash("sha1").update(readFileSync(file)).digest("hex").slice(0, 12);
const features = new Map(
  readdirSync(featuresDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => [f.slice(0, -3), sha(join(featuresDir, f))]),
);

for (const lang of langs) {
  console.log(`${lang} (${LANGS[lang].name})`);
  const missing = [], extra = [], mismatched = [], plurals = [];
  let have = 0;
  for (const s of sections) {
    const file = join(stringsDir, lang, `${s}.ts`);
    const tr = existsSync(file) ? flatten((await load(file)).default) : new Map();
    const en = english.get(s);
    for (const [k, v] of en) {
      if (!tr.has(k)) missing.push(`${s}.${k}`);
      else {
        have++;
        const t = tr.get(k);
        const drop = OPTIONAL[`${s}.${k}`] ?? [];
        if (without(placeholders(t), drop) !== without(placeholders(v), drop)) mismatched.push(`${s}.${k}: placeholders {${placeholders(t)}} vs English {${placeholders(v)}}`);
        else if (tags(t) !== tags(v)) mismatched.push(`${s}.${k}: HTML tags [${tags(t)}] vs English [${tags(v)}]`);
        for (const pr of pluralProblems(t, lang)) plurals.push(`${s}.${k}: ${pr}`);
      }
    }
    for (const k of tr.keys()) if (!en.has(k)) extra.push(`${s}.${k}`);
  }
  console.log(`  strings: ${have} of ${enKeys} translated`);
  report(lang, "missing strings (shown in English)", missing);
  report(lang, "strings English no longer has", extra);
  report(lang, "strings that differ from the English in placeholders or markup", mismatched);
  report(lang, "plural blocks to fix", plurals);

  const dir = join(root, "src/content/features-i18n", lang);
  const done = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)) : [];
  const stale = [], orphans = [];
  for (const slug of done) {
    if (!features.has(slug)) { orphans.push(slug); continue; }
    const src = /^source:\s*"?([0-9a-f]+)"?\s*$/m.exec(readFileSync(join(dir, `${slug}.md`), "utf8"))?.[1];
    if (src !== features.get(slug)) stale.push(`${slug} (made from ${src ?? "?"}, English is now ${features.get(slug)})`);
  }
  const absent = [...features.keys()].filter((f) => !done.includes(f));
  console.log(`  feature pages: ${done.length - orphans.length} of ${features.size} translated`);
  report(lang, "feature pages not translated (shown in English)", absent);
  report(lang, "stale feature translations (English changed since)", stale);
  report(lang, "translations of features that no longer exist", orphans);
}

console.log(findings ? `check-i18n: ${findings} finding(s)` : "check-i18n: every translation is complete and current");
if (strict && findings) process.exit(1);
