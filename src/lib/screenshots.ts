// Every screenshot the site shows off: the home page's slideshow, the Project
// Map spotlight and the /screenshots gallery read from here.
//
// Captures follow the docs figures' convention (src/lib/rehype-doc-figures.mjs):
// 2x, in the app's light theme, with a `.dark` twin the dark site themes show
// instead. scripts/gen-thumbs.mjs builds the small WebP thumbnails the gallery
// grid uses (`<dir>/thumbs/<name>.webp`).
//
// The words (titles, captions, alt texts, the "more" links' labels) are in
// src/i18n/strings/en/screenshots.ts, keyed by each shot's key, so a page shows
// them in its language: localizeShots() and gallerySections(lang).
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { docsBase } from "./editora";
import { featureShotAlt, groupedFeatures, groupId } from "./features";
import { DEFAULT_LANG, type Lang } from "../i18n/locales";
import { ui, fmt, type UI } from "../i18n/ui";

export type Shot = {
  /** Full-size capture, `/`-rooted. The light one when there is a twin. */
  src: string;
  /** Its dark-theme twin, or null. */
  dark: string | null;
  /** The capture's pixel size, read from the file, for the <img> width and
      height attributes (so the page does not shift as pictures load). */
  width: number;
  height: number;
  thumb: string;
  thumbDark: string | null;
  /** A few words, for the slideshow's tabs and the gallery grid. */
  title: string;
  /** One sentence under the picture. */
  caption: string;
  alt: string;
  /** A page that says more about what the picture shows. */
  more?: { href: string; label: string };
  /** The shot's words in the strings (`screenshots.shots`); none for a feature's capture. */
  key?: ShotKey;
  /** Its "more" link (`MORE` and `screenshots.more`). */
  moreKey?: MoreKey;
};

type ShotKey = keyof UI["screenshots"]["shots"];
type MoreKey = keyof UI["screenshots"]["more"];

/** Where each "more" link goes; its label is `screenshots.more.<key>`. */
const MORE: Record<MoreKey, string> = {
  projectMap: "/features/project-map",
  httpClient: "/features/http-client",
  markdownPreview: "/features/markdown-preview",
  git: "/features/git",
  buildTools: "/features/build-tools",
  docsWorkspace: `${docsBase}/workspace/`,
  docsNavigation: `${docsBase}/navigation/`,
  docsBookmarksNotes: `${docsBase}/bookmarks-notes/`,
  docsTroubleshooting: `${docsBase}/troubleshooting/`,
  runFiles: "/features/run-files",
  runConfigurations: "/features/run-configurations",
  remoteSftp: "/features/remote-sftp",
  themesFonts: "/features/themes-fonts",
  settingsSync: "/features/settings-sync",
  docsEditing: `${docsBase}/editing/`,
  docsThemesFonts: `${docsBase}/themes-fonts/`,
  docsSnippetsTemplates: `${docsBase}/snippets-templates/`,
  docsHtml: `${docsBase}/html/`,
  docsLanguages: `${docsBase}/languages/`,
  docsPreviews: `${docsBase}/previews/`,
  docsEncryptedFiles: `${docsBase}/encrypted-files/`,
  docsKeymaps: `${docsBase}/keymaps/`,
  docsAi: `${docsBase}/ai/`,
  docsMcp: `${docsBase}/mcp/`,
  docsExternalTools: `${docsBase}/external-tools/`,
  docsPlugins: `${docsBase}/plugins/`,
  docsLsp: `${docsBase}/lsp/`,
  docsDeployments: `${docsBase}/deployments/`,
  docsGit: `${docsBase}/git/`,
  docsMacros: `${docsBase}/macros/`,
  docsMarkdown: `${docsBase}/markdown/`,
  docsHttpClient: `${docsBase}/http-client/`,
  docsTerminal: `${docsBase}/terminal/`,
  docsBuildTools: `${docsBase}/build-tools/`,
  docsRunDebug: `${docsBase}/run-debug/`,
  docsGithub: `${docsBase}/github/`,
};

export type ShotSection = { id: string; title: string; lead?: string; shots: Shot[] };

const pub = (p: string) => resolve("public", p.slice(1));
const has = (p: string) => existsSync(pub(p));
const twin = (p: string, make: (base: string, ext: string) => string) => {
  const m = p.match(/^(.*?)(\.[a-z]+)$/)!;
  return make(m[1], m[2]);
};
const darkOf = (src: string) => {
  const d = twin(src, (b, e) => `${b}.dark${e}`);
  return has(d) ? d : null;
};
const thumbOf = (src: string) => {
  const t = twin(src, (b) => b.replace(/\/([^/]+)$/, "/thumbs/$1") + ".webp");
  return has(t) ? t : src;
};

// The pixel size of a PNG, JPEG or WebP, read from its header. Synchronous
// and dependency-free so the shot list stays a plain module-level constant.
function imageSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  if (b.toString("ascii", 1, 4) === "PNG") {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8 ") {
      return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = b[i + 1];
      // SOF0–SOF15 carry the frame size; C4 (DHT), C8 and CC (DAC) do not.
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  throw new Error(`screenshot size: cannot read ${file}`);
}

type ShotText = Pick<Shot, "title" | "caption" | "alt" | "more">;

function capture(src: string, s: ShotText & Pick<Shot, "key" | "moreKey">): Shot {
  if (!has(src)) throw new Error(`screenshot missing: public${src}`);
  const dark = darkOf(src);
  return { src, dark, thumb: thumbOf(src), thumbDark: dark && thumbOf(dark), ...imageSize(pub(src)), ...s };
}

/** A shot's words in `lang`, English where a translation lacks them. */
function textOf(key: ShotKey, moreKey: MoreKey | undefined, lang: Lang): ShotText {
  const t = ui(lang).screenshots;
  const { title, caption, alt } = t.shots[key];
  return { title, caption, alt, ...(moreKey && { more: { href: MORE[moreKey], label: t.more[moreKey] } }) };
}

/** A shot whose words are `screenshots.shots.<key>`, in English. */
const shot = (key: ShotKey, src: string, moreKey?: MoreKey): Shot =>
  capture(src, { ...textOf(key, moreKey, DEFAULT_LANG), key, ...(moreKey && { moreKey }) });

/** The shots with their words in `lang` (a feature's capture is left as it is). */
export const localizeShots = (shots: Shot[], lang: Lang): Shot[] =>
  lang === DEFAULT_LANG ? shots : shots.map((s) => (s.key ? { ...s, ...textOf(s.key, s.moreKey, lang) } : s));

/** The home page's slideshow, in the order it plays. */
export const tourShots: Shot[] = [
  shot("editor", "/screenshots/hero/editor.webp"),
  shot("projectMap", "/screenshots/docs/project-map.png", "projectMap"),
  shot("httpResponse", "/screenshots/docs/http-response.png", "httpClient"),
  shot("markdownPreview", "/screenshots/docs/markdown-preview.png", "markdownPreview"),
  shot("gitLog", "/screenshots/docs/git-log.png", "git"),
  shot("terminal", "/screenshots/docs/terminal.png"),
  shot("maven", "/screenshots/docs/maven.png", "buildTools"),
];

/** The Project Map spotlight's big picture. */
export const mapHero: Shot = tourShots[1];

/** Extra Map captures: the /features spotlight's gallery. */
export const mapShots: Shot[] = [
  shot("references", "/screenshots/map/references.png", "projectMap"),
  shot("recentChanges", "/screenshots/map/recent-changes.png", "projectMap"),
  shot("trail", "/screenshots/map/trail.png", "projectMap"),
  shot("filters", "/screenshots/map/filters.png", "projectMap"),
];

const mapCard = shot("projectMapCard", "/screenshots/docs/project-map-card.png", "projectMap");

/** Docs captures that are not in the slideshow. */
const aroundShots: Shot[] = [
  shot("welcome", "/screenshots/docs/welcome.png", "docsWorkspace"),
  shot("commandPalette", "/screenshots/docs/command-palette.png", "docsNavigation"),
  shot("bookmarks", "/screenshots/docs/bookmarks.png", "docsBookmarksNotes"),
  shot("fileInformation", "/screenshots/file-information.webp"),
  shot("doctor", "/screenshots/docs/doctor.png", "docsTroubleshooting"),
  shot("gitCommit", "/screenshots/docs/git-commit.png", "git"),
  shot("gitBlame", "/screenshots/docs/git-blame.png", "git"),
  shot("runFile", "/screenshots/docs/run-file.png", "runFiles"),
  shot("runConfigurations", "/screenshots/docs/run-configurations.png", "runConfigurations"),
  shot("remoteConnect", "/screenshots/docs/remote-connect.png", "remoteSftp"),
  shot("settings", "/screenshots/docs/settings.png", "themesFonts"),
  shot("settingsSync", "/screenshots/docs/settings-sync.png", "settingsSync"),
];

/** Docs captures for the pages that show one feature each. */
const docsShots: Shot[] = [
  shot("multipleCursors", "/screenshots/docs/multiple-cursors.png", "docsEditing"),
  shot("hexViewer", "/screenshots/docs/hex-viewer.png", "docsEditing"),
  shot("themePicker", "/screenshots/docs/theme-picker.png", "docsThemesFonts"),
  shot("snippetPicker", "/screenshots/docs/snippet-picker.png", "docsSnippetsTemplates"),
  shot("templatePicker", "/screenshots/docs/template-picker.png", "docsSnippetsTemplates"),
  shot("notes", "/screenshots/docs/notes.png", "docsBookmarksNotes"),
  shot("htmlStructure", "/screenshots/docs/html-structure.png", "docsHtml"),
  shot("spellCheck", "/screenshots/docs/spell-check.png", "docsLanguages"),
  shot("openapiPreview", "/screenshots/docs/openapi-preview.png", "docsPreviews"),
  shot("crontabPreview", "/screenshots/docs/crontab-preview.png", "docsPreviews"),
  shot("encryptRecipients", "/screenshots/docs/encrypt-recipients.png", "docsEncryptedFiles"),
  shot("settingsKeymaps", "/screenshots/docs/settings-keymaps.png", "docsKeymaps"),
  shot("settingsAi", "/screenshots/docs/settings-ai.png", "docsAi"),
  shot("settingsMcp", "/screenshots/docs/settings-mcp.png", "docsMcp"),
  shot("settingsExternalTools", "/screenshots/docs/settings-external-tools.png", "docsExternalTools"),
  shot("settingsPlugins", "/screenshots/docs/settings-plugins.png", "docsPlugins"),
  shot("lspReferences", "/screenshots/docs/lsp-references.png", "docsLsp"),
  shot("lspHover", "/screenshots/docs/lsp-hover.png", "docsLsp"),
  shot("deployments", "/screenshots/docs/deployments.png", "docsDeployments"),
  shot("findInFiles", "/screenshots/docs/find-in-files.png", "docsNavigation"),
  shot("gitBranches", "/screenshots/docs/git-branches.png", "docsGit"),
  shot("gitPeekChange", "/screenshots/docs/git-peek-change.png", "docsGit"),
  shot("macroRecording", "/screenshots/docs/macro-recording.png", "docsMacros"),
  shot("markdownFormatBar", "/screenshots/docs/markdown-format-bar.png", "docsMarkdown"),
  shot("markdownLint", "/screenshots/docs/markdown-lint.png", "docsMarkdown"),
  shot("markdownBacklinks", "/screenshots/docs/markdown-backlinks.png", "docsMarkdown"),
  shot("httpEnvironments", "/screenshots/docs/http-environments.png", "docsHttpClient"),
  shot("editorGroups", "/screenshots/docs/editor-groups.png", "docsWorkspace"),
  shot("terminalFind", "/screenshots/docs/terminal-find.png", "docsTerminal"),
  shot("testResults", "/screenshots/docs/test-results.png", "docsBuildTools"),
  shot("packageScripts", "/screenshots/docs/package-scripts.png", "docsBuildTools"),
  shot("lspCodeActions", "/screenshots/docs/lsp-code-actions.png", "docsLsp"),
  shot("lspProblems", "/screenshots/docs/lsp-problems.png", "docsLsp"),
  shot("lspRename", "/screenshots/docs/lsp-rename.png", "docsLsp"),
  shot("editBreakpoint", "/screenshots/docs/edit-breakpoint.png", "docsRunDebug"),
  shot("debugAttachToProcess", "/screenshots/docs/debug-attach-to-process.png", "docsRunDebug"),
  shot("debugLambdaBreakpoint", "/screenshots/docs/debug-lambda-breakpoint.png", "docsRunDebug"),
  shot("debugMemberMarks", "/screenshots/docs/debug-member-marks.png", "docsRunDebug"),
  shot("debugPinnedValues", "/screenshots/docs/debug-pinned-values.png", "docsRunDebug"),
  shot("debugGoGoroutines", "/screenshots/docs/debug-go-goroutines.png", "docsRunDebug"),
  shot("debugRustValues", "/screenshots/docs/debug-rust-values.png", "docsRunDebug"),
  shot("debugSettingsGo", "/screenshots/docs/debug-settings-go.png", "docsRunDebug"),
  shot("debugHistory", "/screenshots/docs/debug-history.png", "docsRunDebug"),
  shot("debugHistoryList", "/screenshots/docs/debug-history-list.png", "docsRunDebug"),
  shot("debugDisassembly", "/screenshots/docs/debug-disassembly.png", "docsRunDebug"),
  shot("debugSettingsCpp", "/screenshots/docs/debug-settings-cpp.png", "docsRunDebug"),
  shot("debugSettingsLanguages", "/screenshots/docs/debug-settings-languages.png", "docsRunDebug"),
  shot("debugSessions", "/screenshots/docs/debug-sessions.png", "docsRunDebug"),
  shot("debugBothQuestion", "/screenshots/docs/debug-both-question.png", "docsRunDebug"),
  shot("debugCompounds", "/screenshots/docs/debug-compounds.png", "docsRunDebug"),
  shot("debugTriggeredBreakpoint", "/screenshots/docs/debug-triggered-breakpoint.png", "docsRunDebug"),
  shot("debugBreakpointGroups", "/screenshots/docs/debug-breakpoint-groups.png", "docsRunDebug"),
  shot("debugAddLogpoint", "/screenshots/docs/debug-add-logpoint.png", "docsRunDebug"),
  shot("debugLogpointConsole", "/screenshots/docs/debug-logpoint-console.png", "docsRunDebug"),
  shot("debugLoadedSources", "/screenshots/docs/debug-loaded-sources.png", "docsRunDebug"),
  shot("debugModules", "/screenshots/docs/debug-modules.png", "docsRunDebug"),
  shot("debugEvalSource", "/screenshots/docs/debug-eval-source.png", "docsRunDebug"),
  shot("debugMarkObject", "/screenshots/docs/debug-mark-object.png", "docsRunDebug"),
  shot("debugViewAsJson", "/screenshots/docs/debug-view-as-json.png", "docsRunDebug"),
  shot("trustFolder", "/screenshots/docs/trust-folder.png", "docsWorkspace"),
  shot("githubPrReview", "/screenshots/docs/github-pr-review.png", "docsGithub"),
  shot("settingsToolWindows", "/screenshots/docs/settings-tool-windows.png", "docsWorkspace"),
];

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "");
const hashOf = (src: string) => createHash("sha1").update(readFileSync(pub(src))).digest("hex");

/**
 * The /screenshots gallery: everything above, then each feature's capture,
 * with the words in `lang`.
 */
export async function gallerySections(lang: Lang = DEFAULT_LANG): Promise<ShotSection[]> {
  const t = ui(lang).screenshots;
  const section = (id: string, key: keyof typeof t.sections, shots: Shot[]): ShotSection => ({
    id,
    ...t.sections[key],
    shots: localizeShots(shots, lang),
  });
  const sections: ShotSection[] = [
    section("highlights", "highlights", tourShots),
    section("project-map", "projectMap", [mapCard, ...mapShots]),
    section("around-the-editor", "aroundTheEditor", aroundShots),
    section("from-the-docs", "fromTheDocs", docsShots),
  ];
  // A feature whose picture is one of the above (the Project Map's is the
  // docs capture) is not shown twice.
  const seen = new Set(sections.flatMap((s) => s.shots.map((x) => hashOf(x.src))));
  for (const g of await groupedFeatures(lang)) {
    const shots = g.items.flatMap((f) => {
      const src = ["png", "jpg", "jpeg", "webp"]
        .map((e) => `/screenshots/features/${f.id}.${e}`)
        .find(has);
      if (!src || seen.has(hashOf(src))) return [];
      return [
        capture(src, {
          title: f.data.title,
          caption: stripTags(f.data.summary),
          alt: featureShotAlt(f, lang),
          more: { href: `/features/${f.id}`, label: fmt(t.featureMore, { title: f.data.title }) },
        }),
      ];
    });
    if (shots.length) sections.push({ id: groupId(g.key), title: g.title, shots });
  }
  return sections;
}
