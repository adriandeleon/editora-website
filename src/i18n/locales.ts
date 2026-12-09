// The languages the site is translated into, and the helpers that map a page
// between them. docs/i18n-design.md explains the scheme: English is served at
// the existing URLs, every other language under /<code>/ with the same path.
// The codes are Editora's own (messages_<code>.properties).

export type LangInfo = {
  /** BCP 47 tag for <html lang>, hreflang and the sitemap. */
  tag: string;
  /** The language's name in itself, for the language switcher. */
  name: string;
};

export const LANGS = {
  en: { tag: "en", name: "English" },
  it: { tag: "it", name: "Italiano" },
  es: { tag: "es", name: "Español" },
  fr: { tag: "fr", name: "Français" },
  pt: { tag: "pt", name: "Português" },
  de: { tag: "de", name: "Deutsch" },
  nl: { tag: "nl", name: "Nederlands" },
  pl: { tag: "pl", name: "Polski" },
  ru: { tag: "ru", name: "Русский" },
  zh: { tag: "zh-Hans", name: "简体中文" },
  hi: { tag: "hi", name: "हिन्दी" },
} as const satisfies Record<string, LangInfo>;

export type Lang = keyof typeof LANGS;
export const DEFAULT_LANG: Lang = "en";
/** Every language, English first. */
export const LOCALES = Object.keys(LANGS) as Lang[];
/** The languages served under a /<code>/ prefix. */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LANG);

export const isLang = (s: string | undefined): s is Lang =>
  s !== undefined && Object.hasOwn(LANGS, s);

/** getStaticPaths for a route under src/pages/[lang]/: one path per prefixed language. */
export const langPaths = () => PREFIXED_LOCALES.map((lang) => ({ params: { lang } }));

/**
 * Splits a pathname into its language and the language-neutral path:
 * "/de/features/git/" → { lang: "de", path: "/features/git/" },
 * "/features/git/" → { lang: "en", path: "/features/git/" }.
 */
export function splitLocale(pathname: string): { lang: Lang; path: string } {
  const m = /^\/([a-z]{2})(\/.*|$)/.exec(pathname);
  if (m && m[1] !== DEFAULT_LANG && isLang(m[1])) return { lang: m[1], path: m[2] || "/" };
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

/** The language of the page being rendered, from its URL. */
export const langOf = (url: URL): Lang => splitLocale(url.pathname).lang;

// The pages that have a translation: everything else (the guide, News, the
// per-command pages) is English only, and a translated page links to it in
// English. Paths are matched with a trailing slash, without query or hash.
const TRANSLATED = [
  /^\/$/,
  /^\/features\/$/,
  /^\/features\/[a-z0-9-]+\/$/,
  /^\/(compare|keybindings|commands|plugins|screenshots)\/$/,
  /^\/whats-new\/$/,
  /^\/whats-new\/[0-9][0-9.]*\/$/,
];

const slashed = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/** Whether the language-neutral path (e.g. "/features/git/") has translations. */
export const isTranslatedPath = (path: string) => {
  const p = slashed(path);
  return TRANSLATED.some((re) => re.test(p));
};

/**
 * The URL of `href` in `lang`: a site path to a translated page gets the
 * language's prefix (query and hash kept, the original slash style kept);
 * anything else (English-only pages, files, external links) is returned as is.
 */
export function localizeHref(href: string, lang: Lang): string {
  if (lang === DEFAULT_LANG || !href.startsWith("/") || href.startsWith("//")) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? "" : href.slice(cut);
  if (splitLocale(path).lang !== DEFAULT_LANG) return href; // already localized
  if (!isTranslatedPath(path)) return href;
  return `/${lang}${path === "/" ? "/" : path}${rest}`;
}

/**
 * The same page in `lang`, for the language switcher and hreflang: `path` is
 * language-neutral. A page with no translations has no other-language URL, so
 * this gives that language's home page instead.
 */
export function pageIn(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path;
  return isTranslatedPath(path) ? `/${lang}${path}` : `/${lang}/`;
}
