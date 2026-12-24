// Hand-written highlights of the current release for the home page's
// "What's new" block. Update it with each release, from that release's news
// post; scripts/GenRoadmap.java no longer writes this file.
//
// This is the English text. Translations go in src/i18n/strings/<lang>/home.ts
// under whatsNew.items, keyed by each entry's `key`: give every entry a short,
// unique key (a slug of its subject) and a new one when its text is rewritten,
// so a translation never shows beside a highlight it was not made from. An
// entry whose key a language lacks is shown in English.

export type NewsItem = { key: string; title: string; detail: string };

export const whatsNew: NewsItem[] = [
  { key: "ade-window", title: "The ADE (alpha)", detail: "A second window built around agent sessions: several at once, each in its own Git worktree, with its plan, diff, terminal and tests beside the transcript." },
  { key: "ade-control", title: "Agent work you can check and undo", detail: "Each turn says whether the agent checked its changes, a second agent can review them, and Rewind also puts back files a shell command changed." },
  { key: "agents-refactor-debug", title: "Agents refactor and debug", detail: "Through the MCP server, agents rename, fix and format with the language server, and run a failing test under the debugger." },
  { key: "activity", title: "Activity", detail: "One tab shows what Editora and every program it started cost in CPU and memory, and stops or restarts them." },
  { key: "ru-zh-hi", title: "Russian, Chinese and Hindi", detail: "The interface now comes in eleven languages. The new translations are machine-made and await a native speaker's review." },
  { key: "java-memory", title: "Lighter Java projects", detail: "Java projects share one library index, so each further project or worktree adds about 18 MB instead of 153 MB." },
];
