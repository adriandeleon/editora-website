// @ts-check
import { defineConfig } from "astro/config";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import { version } from "./src/lib/version.ts";
import { docVersions } from "./src/lib/doc-versions.ts";
import { appDocs } from "./src/lib/app-docs.ts";
import rehypeDocFigures from "./src/lib/rehype-doc-figures.mjs";
import { LANGS, DEFAULT_LANG, splitLocale } from "./src/i18n/locales.ts";

// Served at the custom apex domain editora-project.dev (www. redirects to it).
// No `base` — the site lives at the domain root, so asset/link paths are "/".

// Docs are versioned under /docs/v-<version>/. Authored Markdown links use plain
// /docs/... paths; this rewrites them to the versioned base at build time, so
// content never hardcodes the version (bumping it just regenerates version.ts).
const docsBase = `/docs/v-${version}`;

// The slugs of the current docs, read from the same directory the `docs`
// content collection globs (src/content/docs/**/*.md). The collection itself
// is not importable here, so this mirrors its id derivation: the path relative
// to that directory, extension dropped, forward slashes. Used to give every
// current page a stable unversioned URL (see `redirects` below).
const DOCS_DIR = fileURLToPath(new URL("./src/content/docs", import.meta.url));
const docSlugs = readdirSync(DOCS_DIR, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && d.name.endsWith(".md"))
  .map((d) =>
    join(d.parentPath, d.name)
      .slice(DOCS_DIR.length + 1)
      .replace(/\.md$/, "")
      .split(/[\\/]/)
      .join("/"),
  )
  .sort();

// Where a current doc page lives. The introduction is the version's landing
// page (src/pages/docs/[version]/index.astro); everything else is /<slug>.
const currentDocPath = (slug) =>
  slug === "introduction" ? docsBase : `${docsBase}/${slug}`;

// An archived page under src/content/docs-archive/<version>/ resolves its links
// against *its own* version. Otherwise a 0.9.10 page would link out into the
// current docs and quietly stop being a record of that release. The version
// comes from the file being processed, so nothing needs threading through.
const ARCHIVE_DIR = /[\\/]src[\\/]content[\\/]docs-archive[\\/]([^\\/]+)[\\/]/;

function baseForFile(file) {
  const path = file?.path ?? file?.history?.[0] ?? "";
  const m = ARCHIVE_DIR.exec(String(path));
  return m ? `/docs/v-${m[1]}` : docsBase;
}

// Adds the slash GitHub Pages would otherwise answer with a 301 (the pages are
// emitted as directories): "/docs/x#y" -> "/docs/x/#y".
function slashed(href) {
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? "" : href.slice(cut);
  return (path.endsWith("/") ? path : `${path}/`) + rest;
}

// The current guide links to each page's stable /docs/<slug>/ URL (its
// canonical; src/pages/docs/[slug].astro) on the website. An archived page,
// and the copy inside the app, which serves only versioned pages, link within
// their own version.
function rehypeVersionDocs() {
  return (tree, file) => {
    const base = baseForFile(file);
    const stable = !appDocs && base === docsBase;
    const rewrite = (node) => {
      if (node.type === "element" && node.tagName === "a" && node.properties) {
        const h = node.properties.href;
        if (typeof h === "string") {
          if (h === "/docs" || h.startsWith("/docs#") || h === "/docs/")
            node.properties.href = slashed(stable ? `/docs${h.slice(5)}` : base + h.slice(5));
          else if (h.startsWith("/docs/") && !h.startsWith("/docs/v-"))
            node.properties.href = slashed(stable ? h : base + h.slice("/docs".length));
        }
      }
      if (node.children) for (const c of node.children) rewrite(c);
    };
    rewrite(tree);
  };
}

// A Markdown table scrolls inside its own box on a narrow screen instead of
// widening the page (a docs page must never scroll sideways on a phone).
function rehypeTableWrap() {
  return (tree) => {
    const wrap = (node) => {
      if (!node.children) return;
      node.children = node.children.map((c) =>
        c.type === "element" && c.tagName === "table"
          ? { type: "element", tagName: "div", properties: { className: ["table-wrap"] }, children: [c] }
          : (wrap(c), c),
      );
    };
    wrap(tree);
  };
}

// Adds the trailing slash to every redirect target (see `redirects` below).
function withTrailingSlash(redirects) {
  return Object.fromEntries(
    Object.entries(redirects).map(([from, to]) => [from, to.endsWith("/") ? to : `${to}/`]),
  );
}

export default defineConfig({
  site: "https://editora-project.dev",
  // The site's languages (src/i18n/locales.ts, docs/i18n-design.md): English at
  // the existing URLs, every other language under /<code>/. The translated
  // routes are src/pages/[lang]/.
  i18n: {
    locales: Object.keys(LANGS),
    defaultLocale: DEFAULT_LANG,
    routing: { prefixDefaultLocale: false },
  },
  // pagefind() runs the Pagefind indexer inside `astro build` (so it works no
  // matter how CI invokes the build) and serves the index in `astro dev`.
  // The sitemap lists canonical URLs only. An archived version's docs and
  // command pages canonicalise to the current version (see Layout.astro's
  // canonicalPath), so listing them — about 22,000 of them — would only point
  // crawlers at pages they are told to skip. Redirects are never listed.
  integrations: [
    sitemap({
      // Lists each translated page's other languages as xhtml:link alternates.
      i18n: {
        defaultLocale: DEFAULT_LANG,
        locales: Object.fromEntries(Object.entries(LANGS).map(([code, l]) => [code, l.tag])),
      },
      filter: (page) => {
        // A translated page is judged by its English path (/de/x/ by /x/).
        const path = splitLocale(new URL(page).pathname).path;
        // The newest What's New series page canonicalises to /whats-new/.
        if (path === `/whats-new/${version.split(".").slice(0, 2).join(".")}/`) return false;
        const m = /^\/docs\/(v-[^/]+)\/(.*)$/.exec(path);
        if (!m) return true;
        // Archived versions canonicalise to the current pages; the current
        // version's guide and landing page canonicalise to /docs/<slug>/ and
        // /docs/. Its command pages have no other home.
        return m[1] === `v-${version}` && m[2].startsWith("commands/");
      },
    }),
    pagefind(),
  ],
  // `astro dev` watches the whole project folder. The built site (dist/, about
  // 19,000 folders) and Claude Code worktrees under .claude/ are not sources,
  // and watching them can exhaust the system's file-watch limits.
  // Scripts and styles go in cached files under /_astro instead of inline:
  // every one of the ~25,000 pages (one per command per served version) carries
  // the same header, search and page styles, and inline copies made the build
  // grow toward GitHub Pages' 1 GB limit (npm run check:size).
  build: {
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
    server: {
      watch: { ignored: ["**/dist/**", "**/.claude/**"] },
    },
  },
  markdown: {
    rehypePlugins: [rehypeVersionDocs, rehypeDocFigures, rehypeTableWrap],
  },
  // The current guide is served at stable URLs, /docs/ and /docs/<slug> (its
  // canonical URLs, so a release does not move it); the versioned URLs stay
  // served because each app
  // version pins its own /docs/v-<version>/ links, and past versions keep their
  // archived copy. Every served version's command index points at the
  // searchable command list.
  //
  // Every target ends in a slash: the pages are emitted as directories, and
  // GitHub Pages answers a slashless directory URL with a 301 to the slashed
  // one, so a redirect page's canonical would otherwise point at a redirect.
  redirects: withTrailingSlash({
    // The blog was folded into News (2026-11-03). Old post URLs land on the
    // release's news post or the closest feature page, or on /news.
    // The Roadmap page was removed (2026-11-25): it had drifted from the
    // work and mostly listed shipped features, which What's New covers.
    "/roadmap": "/whats-new",
    "/blog": "/news",
    "/blog/building-a-keyboard-first-editor": "/news",
    "/blog/editora-0-10-0": "/news/2026-08-03-editora-0-10-0-released",
    "/blog/editora-0-12-0": "/news/2026-08-16-editora-0-12-0-released",
    "/blog/editora-0-13-0": "/news/2026-08-26-editora-0-13-0-released",
    "/blog/editora-0-14-0": "/news/2026-08-29-editora-0-14-0-released",
    "/blog/editora-0-15-0": "/news/2026-08-30-editora-0-15-0-released",
    "/blog/editora-0-9-1": "/news/2026-07-06-editora-0-9-1-released",
    "/blog/editora-0-9-10": "/news/2026-07-26-editora-0-9-10-released",
    "/blog/editora-0-9-2": "/news/2026-07-08-editora-0-9-2-released",
    "/blog/editora-0-9-3": "/news/2026-07-10-editora-0-9-3-released",
    "/blog/editora-0-9-4": "/news/2026-07-13-editora-0-9-4-released",
    "/blog/editora-0-9-5": "/news/2026-07-15-editora-0-9-5-released",
    "/blog/editora-0-9-6": "/news/2026-07-17-editora-0-9-6-released",
    "/blog/editora-0-9-7": "/news/2026-07-18-editora-0-9-7-released",
    "/blog/editora-0-9-8": "/news/2026-07-20-editora-0-9-8-released",
    "/blog/editora-0-9-9": "/news/2026-07-21-editora-0-9-9-released",
    "/blog/extending-editora-with-plugins": "/features/plugins",
    "/blog/faster-cold-start-with-an-aot-cache": "/news/2026-06-13-faster-cold-start",
    "/blog/going-headless-to-stay-alive": "/news",
    "/blog/html-live-preview": "/features/html-live-preview",
    "/blog/keeping-the-ui-thread-sacred": "/news",
    "/blog/one-dap-client-three-debuggers": "/news",
    "/blog/orphaned-language-servers-and-symlinks": "/news",
    "/blog/personal-notes-that-survive-edits": "/features/bookmarks-notes",
    "/blog/rebuilding-the-editora-website": "/news/2026-07-24-the-site-got-a-redesign",
    "/blog/rendering-markdown-like-github": "/news",
    "/blog/shipping-javafx-to-five-platforms": "/news",
    "/blog/signing-the-plugin-registry": "/news",
    "/blog/the-black-window-bounding-gpu-textures": "/news",
    "/blog/why-your-app-cant-find-git": "/news",
    // On the website /docs/ is the guide's landing page itself
    // (src/pages/docs/index.astro); the app's copy has only the versioned one.
    ...(appDocs ? { "/docs": docsBase } : {}),
    // The site serves each current page at /docs/<slug> itself
    // (src/pages/docs/[slug].astro); the copy inside the app has only the
    // versioned pages, so there the stable URL redirects.
    ...(appDocs
      ? Object.fromEntries(docSlugs.map((slug) => [`/docs/${slug}`, currentDocPath(slug)]))
      : {}),
    ...Object.fromEntries(
      docVersions.map((v) => [`${v.base}/commands`, "/commands"]),
    ),
  }),
});
