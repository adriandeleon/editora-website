// Keeps a translated page's links in its language. Templates, Markdown and the
// interface strings all write plain site paths ("/features/git/",
// "/keybindings"); on a page under /<lang>/ this rewrites every <a href> that
// points at a translated page to that language's copy, and leaves the rest
// (the guide, News, files, other sites) pointing at English. Links that name
// their language with an hreflang attribute (the language switcher) are left
// alone. English pages pass through untouched.
//
// Only <a> tags are rewritten: a <link> (canonical, hreflang alternates, RSS)
// already says what it means.
import { defineMiddleware } from "astro:middleware";
import { DEFAULT_LANG, localizeHref, splitLocale } from "./i18n/locales";

const ANCHOR = /<a\b[^>]*>/g;
// href, and the page link the screenshot viewer opens (Lightbox.astro).
const HREF = /(\s(?:href|data-lb-more)=")([^"]*)(")/g;

export const onRequest = defineMiddleware(async (context, next) => {
  const { lang } = splitLocale(context.url.pathname);
  const res = await next();
  if (lang === DEFAULT_LANG || !(res.headers.get("content-type") ?? "").includes("text/html")) {
    return res;
  }
  const html = await res.text();
  const out = html.replace(ANCHOR, (tag) =>
    /\shreflang=/.test(tag) ? tag : tag.replace(HREF, (_, a, href, z) => a + localizeHref(href, lang) + z),
  );
  return new Response(out, { status: res.status, statusText: res.statusText, headers: res.headers });
});
