// Command titles and descriptions in the reader's language, as Editora's own
// palette shows them. scripts/GenCommands.java writes one table per language
// from the app's messages_<lang>.properties (src/lib/commands-i18n/<lang>.ts);
// a language or a command the catalogs lack falls back to the English title in
// src/lib/commands.ts.
import { commandGroups, type Cmd } from "./commands";
import type { Lang } from "../i18n/locales";

type Table = Record<string, readonly [title: string, desc?: string]>;

const tables = import.meta.glob<{ default: Table }>("./commands-i18n/*.ts", { eager: true });
const byLang = new Map<string, Table>(
  Object.entries(tables).map(([path, mod]) => [/([^/]+)\.ts$/.exec(path)![1], mod.default]),
);
const english = new Map<string, Cmd>(
  commandGroups.flatMap((g) => g.commands).map((c) => [c.id, c]),
);

/** Whether Editora's catalogs have command titles in `lang` (English always does). */
export const hasCommandCatalog = (lang: Lang) => lang === "en" || byLang.has(lang);

/** The command's title in `lang`, else in English; undefined for an unknown id. */
export function commandTitle(id: string, lang: Lang): string | undefined {
  return byLang.get(lang)?.[id]?.[0] ?? english.get(id)?.title;
}

/** The command's description in `lang`, else in English. */
export function commandDesc(id: string, lang: Lang): string | undefined {
  const row = byLang.get(lang)?.[id];
  return row && row[1] !== undefined ? row[1] : english.get(id)?.desc;
}

/** A copy of the command with its title and description in `lang`. */
export function localizeCommand(c: Cmd, lang: Lang): Cmd {
  if (lang === "en") return c;
  return { ...c, title: commandTitle(c.id, lang) ?? c.title, desc: commandDesc(c.id, lang) };
}
