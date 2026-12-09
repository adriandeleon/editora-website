# Translating the website: design

Status: agreed, 2026-12-08. Round 1 covers the site chrome, the home page,
the feature pages and the top-level pages. The user guide (`src/content/docs`,
`docs-archive`), News, the blog redirects and the per-command pages stay in
English; the guide is a later round.

## Languages

The site speaks every language Editora's interface does: English (default),
Italian `it`, Spanish `es`, French `fr`, Portuguese `pt`, German `de`, Dutch
`nl`, Polish `pl`, Russian `ru`, Simplified Chinese `zh` and Hindi `hi`. The
codes are the app's own (`messages_<lang>.properties`, `Messages.LANGUAGES`).

| Code | URL prefix | `<html lang>` / `hreflang` | Name in the switcher |
| ---- | ---------- | -------------------------- | -------------------- |
| en   | (none)     | `en`                       | English              |
| it   | `/it/`     | `it`                       | Italiano             |
| es   | `/es/`     | `es`                       | Español              |
| fr   | `/fr/`     | `fr`                       | Français             |
| pt   | `/pt/`     | `pt`                       | Português            |
| de   | `/de/`     | `de`                       | Deutsch              |
| nl   | `/nl/`     | `nl`                       | Nederlands           |
| pl   | `/pl/`     | `pl`                       | Polski               |
| ru   | `/ru/`     | `ru`                       | Русский              |
| zh   | `/zh/`     | `zh-Hans`                  | 简体中文             |
| hi   | `/hi/`     | `hi`                       | हिन्दी                |

The URL uses the app's short code; `zh-Hans` goes only where a language tag is
read by browsers and search engines (`<html lang>`, `hreflang`, the sitemap),
since it is the accurate tag for Simplified Chinese whatever the region.

## URLs

Astro's built-in i18n routing with `prefixDefaultLocale: false`: every English
URL stays exactly where it is, and a translation lives under its language code
with the same path, `/de/features/git/`, `/zh/compare/`. Nothing is redirected
and no English page moves.

There is no automatic redirect by browser language. GitHub Pages cannot do it
on the server, a script redirect hurts crawlers and people who chose English,
and the switcher is one click.

## What gets translated

| Page | Translated? |
| ---- | ----------- |
| Header, footer, search box, theme picker, skip link | yes (UI dictionary) |
| `/` home, and the components it uses | yes |
| `/features/`, `/features/<slug>/` (67 pages) | yes |
| `/compare/`, `/plugins/`, `/screenshots/` | yes |
| `/commands/`, `/keybindings/` | yes: the page text from the dictionary, the command titles and descriptions from **Editora's own catalogs** (below) |
| `/whats-new/` and its series pages | the page chrome; the release notes stay in English (decision 3) |
| `/404` | yes, chosen in the browser (below) |
| `/docs/…`, `/news/…`, per-command pages | no, English only this round |

A translated page links to translated pages where they exist and to the
English page otherwise (the guide, News). No English copy is emitted under
`/de/docs/…`: duplicate pages would compete with the English ones in search and
say "German" while being English.

## How the pieces are built

### Locale config: `src/i18n/locales.ts`

The list above, plus helpers: `splitLocale(pathname)` (`/de/features/git/` →
`{ lang: "de", path: "/features/git/" }`), `langOf(url)`, `isTranslatedPath(path)`
(whether a page has translations, for the switcher and `hreflang`),
`localizeHref(href, lang)` and `pageIn(path, lang)`. `astro.config.mjs` reads
the same list for its `i18n` block and the sitemap.

### UI strings: `src/i18n/strings/<lang>/<section>.ts`

One module per page or component and language (`common`, `home`, `compare`,
`commands`…). `src/i18n/strings/en/` is the source and defines the shape;
`src/i18n/ui.ts` merges each language over it, so a missing key falls back to
English at build time, and `npm run check:i18n` lists every missing or leftover
key and every string whose `{placeholders}` or HTML tags differ from the
English, so an English string added later shows up rather than silently going
untranslated. Strings with markup (`<kbd>`, links) are HTML and rendered with
`set:html`; the strings are ours, not user input.

`fmt()` (`src/i18n/fmt.ts`) fills `{name}` placeholders. Where a number
changes the words around it, a string uses a plural block instead, as in
ICU MessageFormat: `{count, plural, one {# языковой сервер} few {# языковых
сервера} many {# языковых серверов} other {# языкового сервера}}`, with `#`
for the number. `fmt(s, vars, lang)` picks the form with `Intl.PluralRules`
for `lang`; an exact `=N` form wins over the category. English and most
languages don't need these, since their counts are always large; Russian and
Polish use them for language servers and the features lead. `check:i18n`
reports a malformed block or one that lacks a form the language uses. Callers
that pass a count pass the page's `lang` too.

Views and components read the page's language from its URL (`langOf(Astro.url)`)
and take their strings from `ui(lang)`. Each page's markup lives in one
component under `src/views/` (`Home.astro`, `Compare.astro`…) rendered by both
the English route (`src/pages/compare.astro`) and the localized one
(`src/pages/[lang]/compare.astro`, one path per non-English language), so a
page's layout and logic exist once.

### Links: `src/middleware.ts`

Templates, Markdown and strings all write plain English site paths
(`/features/git/`, `/keybindings`). On a page under `/<lang>/`, a middleware
rewrites every `<a href>` that points at a translated page to that language's
copy and leaves the rest (the guide, News, files, other sites) pointing at
English. Links that carry `hreflang` (the language switcher) are left alone.
English pages pass through untouched.

Dates and numbers use `Intl` with the page's language (`toLocaleDateString(lang)`).

### Feature pages: a translated collection

The English feature pages stay generated by `scripts/GenFeatures.java` into
`src/content/features/`. Translations go in a second collection,
`src/content/features-i18n/<lang>/<slug>.md`, with the translated `title`,
`summary`, `description`, `alt` and body. `group` and `order` are not repeated:
they come from the English page, so the grid stays in one order everywhere.

Each translation records the English source it was made from,
`source:` (the first 12 hex digits of the English file's SHA-1). `npm run check:i18n` reports translations
whose English page has changed since, so a GenFeatures edit flags the pages to
retranslate rather than leaving silently stale ones. (Reported, not a build
failure: an out-of-date translation is better than none.)

A language that lacks a feature page falls back to the English body under the
localized URL, with the translated chrome and a one-line "This page has not
been translated yet" note, so the grid and the links never break. Round 1
translates all 67 in all ten languages, so the fallback is a safety net.

### Commands and keybindings: the app's catalogs

`src/lib/commands.ts` already takes command titles and descriptions from
Editora's `messages.properties`. `scripts/GenCommands.java` will also read each
`messages_<lang>.properties` and write `src/lib/commands-i18n/<lang>.ts`
(id → title, description), so the German commands page says exactly what the
German palette says, no machine translation involved, and `check:generated`
keeps it in step with the release. A command the catalog lacks shows the
English title. ru, zh and hi are not in a release yet (Editora PR 2195), so
their command tables are generated once that ships; until then those pages
list the English titles under translated page text.

The group names ("Files", "Git & diff") are the site's own and live in the UI
dictionary.

### Glossary

Prose translations use the app's terms: the menu, tool-window, setting and
command names come from the same catalogs, so "Settings → Keymaps" in a
German page reads as the German app labels it. Code, key chords (`C-x C-f`),
command ids, file paths, product names and the name Editora stay as they are.

### Language switcher

A `<select>`-style menu in the header next to the theme picker, listing each
language in its own name. On a translated page each entry goes to the same
page in that language. On an English-only page (the guide, News) the menu is
shown with the other languages going to their home page, and the page says
nothing more; the switcher never offers a URL that does not exist.

The choice is not stored and nothing is redirected (see URLs).

The extra button made the header row tighter, so the links fold behind the
Menu button below 1000px (was 860px). Long nav labels are shortened where a
language would not fit the 980px bar ("Docs" in fr/es/it/pt, "Справка" in
ru). French and Russian are the longest rows; check them after changing the
nav.

### `hreflang`, canonical, sitemap

Every translated page carries `<link rel="alternate" hreflang="…">` for each
language plus `x-default` (the English URL), and its canonical is itself (a
translation is not a duplicate of the English page). The sitemap integration's
`i18n` option writes the same alternates into `sitemap-index.xml`.

### Search

Pagefind splits its index by `<html lang>`, so a German page would only find
German pages, and the guide would vanish from search on every translated
page. The search box on a translated page therefore queries its own language's
index and merges in the English one (Pagefind's `mergeIndex`), so features come
back in German and the guide still turns up in English.

### 404

GitHub Pages serves one `404.html` for every missing URL. It stays English in
the HTML; a small script reads the first path segment and, when it is a
language code, swaps in that language's strings (embedded in the page), so
`/de/nonexistent` shows a German 404.

### Fonts

The site uses the system font stack (no web font). Browsers fall back per
glyph, so Devanagari and Han text render with the system's fonts. The stack
gains `:lang(hi)` and `:lang(zh-Hans)` entries naming the usual system fonts
(Noto Sans Devanagari, Nirmala UI, Kohinoor Devanagari; PingFang SC, Microsoft
YaHei, Noto Sans CJK SC) so each OS picks its good one rather than any font
that happens to have the glyphs, and the line height is loosened a little for
Devanagari. No font file is added to the site.

## Keeping translations current

- `npm run check:i18n`: missing/extra dictionary keys per language and stale
  feature translations. Run by the PR check as a report, not a failure.
- The README gains a "Translations" section: where the strings live, how to add
  a key, how to retranslate a stale feature page, how to add a language.

## Decisions (adl, 2026-12-08)

1. **Chinese URL**: `/zh/`, the app's code; `zh-Hans` in `<html lang>` and `hreflang`.
2. **Untranslated pages** (the guide, News, per-command pages) are not copied
   under the language prefixes; translated pages link to the English ones.
3. **What's New**: the page chrome is translated, the release notes (the
   changelog, regenerated every release) stay in English.
4. **Commands/keybindings**: command titles and descriptions come from
   Editora's catalogs; ru, zh and hi show English titles until the release that
   ships those catalogs (Editora PR 2195).
