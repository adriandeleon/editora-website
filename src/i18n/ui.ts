// The site's interface strings, per language. English is the source and the
// shape: src/i18n/strings/en/<section>.ts. A translation is
// src/i18n/strings/<lang>/<section>.ts with the same keys; any key it lacks
// falls back to English, and `npm run check:i18n` lists the missing and the
// leftover keys. Strings may hold HTML (<kbd>, <strong>, links) and {name}
// placeholders, filled in by fmt().
import en from "./strings/en";
import { DEFAULT_LANG, LOCALES, type Lang } from "./locales";

export type UI = typeof en;
type Widen<T> = T extends string ? string : { [K in keyof T]?: Widen<T[K]> };
/** The type of a translated section: the English keys, every one optional. */
export type Translation<S extends keyof UI> = Widen<UI[S]>;

const modules = import.meta.glob<{ default: Record<string, unknown> }>("./strings/*/*.ts", {
  eager: true,
});

function merge(base: unknown, over: unknown): unknown {
  if (typeof base === "string" || base === null || typeof base !== "object") {
    return typeof over === typeof base ? over : base;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((b, i) => (i < over.length ? merge(b, over[i]) : b));
  }
  const out: Record<string, unknown> = {};
  const o = over && typeof over === "object" ? (over as Record<string, unknown>) : {};
  for (const [k, v] of Object.entries(base as Record<string, unknown>)) out[k] = merge(v, o[k]);
  return out;
}

const dicts = new Map<Lang, UI>([[DEFAULT_LANG, en]]);
for (const lang of LOCALES) {
  if (lang === DEFAULT_LANG) continue;
  const over: Record<string, unknown> = {};
  for (const [path, mod] of Object.entries(modules)) {
    const m = /^\.\/strings\/([^/]+)\/([^/]+)\.ts$/.exec(path);
    if (m && m[1] === lang && m[2] !== "index") over[m[2]] = mod.default;
  }
  dicts.set(lang, merge(en, over) as UI);
}

/** The interface strings for `lang`, English where a translation lacks one. */
export const ui = (lang: Lang): UI => dicts.get(lang) ?? en;

/** The raw translation sections, for scripts/check-i18n. */
export const translationModules = modules;

/**
 * Fills {name} placeholders: fmt("{n} features", { n: 67 }) → "67 features".
 * An unknown placeholder is left as is, so a typo shows on the page.
 */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
