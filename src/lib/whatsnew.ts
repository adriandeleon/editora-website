// Hand-written highlights of the current release for the home page's
// "What's new" block. Update it with each release, from that release's news
// post; scripts/GenRoadmap.java no longer writes this file.

export type NewsItem = { title: string; detail: string };

export const whatsNew: NewsItem[] = [
  { title: "The Editora Agent", detail: "A coding agent built in: it reads code through the language server, runs and debugs tests, asks before running anything, and never sends your secrets to the model." },
  { title: "A first-class AI Agent panel", detail: "Steps as cards, agent changes in the gutter with Keep and Undo, chats in worktrees of their own, and an agent layout that gives the chat the window." },
  { title: "Spring Boot", detail: "New projects and starters from Initializr, run and debug configurations, a Spring Boot tool window, configuration-file help, and beans on the Project Map." },
  { title: "Live Collab (beta)", detail: "Edit one project together, each in your own Editora, with the host's language server for everyone. No account and no server of ours." },
  { title: "Code coverage", detail: "Your tools' LCOV, Cobertura, JaCoCo or Go reports in the gutter, the status bar and the Project Map, and Run Tests with Coverage." },
  { title: "GitLab, rebase and plugins", detail: "GitLab (alpha) through glab, interactive rebase, GitHub notifications, and plugins (now Beta) that bring languages and decorate files." },
];
