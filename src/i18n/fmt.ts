// Fills placeholders in the interface strings (src/i18n/ui.ts), including the
// plural forms languages such as Russian and Polish need around a number. Kept
// apart from ui.ts so Node scripts (scripts/check-i18n.mjs) can load it.
import { DEFAULT_LANG, LANGS, type Lang } from "./locales";

const pluralRules = new Map<Lang, Intl.PluralRules>();
const pluralRule = (lang: Lang) => {
  let r = pluralRules.get(lang);
  if (!r) pluralRules.set(lang, (r = new Intl.PluralRules(LANGS[lang].tag)));
  return r;
};

/** One `{name, plural, one {…} other {…}}` block found at `start` in `s`. */
export function parsePlural(s: string, start: number) {
  const head = /^\{(\w+),\s*plural,\s*/.exec(s.slice(start));
  if (!head) return null;
  const forms: Record<string, string> = {};
  let i = start + head[0].length;
  for (;;) {
    while (/\s/.test(s[i] ?? "")) i++;
    if (s[i] === "}") return { name: head[1], forms, end: i + 1 };
    const key = /^(=\d+|[a-z]+)\s*\{/.exec(s.slice(i));
    if (!key) return null;
    i += key[0].length;
    let depth = 1;
    const from = i;
    for (; i < s.length && depth; i++) {
      if (s[i] === "{") depth++;
      else if (s[i] === "}") depth--;
    }
    if (depth) return null;
    forms[key[1]] = s.slice(from, i - 1);
  }
}

/**
 * Fills {name} placeholders: fmt("{n} features", { n: 67 }) → "67 features".
 * An unknown placeholder is left as is, so a typo shows on the page.
 *
 * A count that changes the words around it takes a plural block, chosen by
 * `lang`'s rules (Intl.PluralRules), with # for the number:
 * "{count, plural, one {# сервер} few {# сервера} many {# серверов} other {# сервера}}".
 * The forms are CLDR's categories (zero, one, two, few, many, other) or an
 * exact =N; `other` is required and is the fallback.
 */
export function fmt(s: string, vars: Record<string, string | number>, lang: Lang = DEFAULT_LANG): string {
  let out = "";
  let i = 0;
  for (let at = s.indexOf("{"); at >= 0; at = s.indexOf("{", i)) {
    const p = parsePlural(s, at);
    if (!p || !(p.name in vars)) {
      out += s.slice(i, at + 1);
      i = at + 1;
      continue;
    }
    const n = Number(vars[p.name]);
    const form = p.forms[`=${n}`] ?? p.forms[pluralRule(lang).select(n)] ?? p.forms.other ?? "";
    out += s.slice(i, at) + fmt(form.replace(/#/g, String(vars[p.name])), vars, lang);
    i = p.end;
  }
  out += s.slice(i);
  return out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
