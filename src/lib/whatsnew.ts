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
  { key: "agent", title: "The Editora Agent", detail: "A coding agent built in: it reads code through the language server, runs and debugs tests, asks before running anything, and never sends your secrets to the model." },
  { key: "agent-panel", title: "A first-class AI Agent panel", detail: "Steps as cards, agent changes in the gutter with Keep and Undo, chats in worktrees of their own, and an agent layout that gives the chat the window." },
  { key: "spring-boot", title: "Spring Boot", detail: "New projects and starters from Initializr, run and debug configurations, a Spring Boot tool window, configuration-file help, and beans on the Project Map." },
  { key: "live-collab", title: "Live Collab (beta)", detail: "Edit one project together, each in your own Editora, with the host's language server for everyone. No account and no server of ours." },
  { key: "coverage", title: "Code coverage", detail: "Your tools' LCOV, Cobertura, JaCoCo or Go reports in the gutter, the status bar and the Project Map, and Run Tests with Coverage." },
  { key: "gitlab-rebase-plugins", title: "GitLab, rebase and plugins", detail: "GitLab (alpha) through glab, interactive rebase, GitHub notifications, and plugins (now Beta) that bring languages and decorate files." },
];
