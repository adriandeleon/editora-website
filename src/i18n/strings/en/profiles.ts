// Editora's three profiles on the home page (src/views/Home.astro): the hero's
// switcher (src/components/ProfileSwitcher.astro), the profile cards
// (ProfileCards.astro), the three chapter headers, and the ADE chapter
// (AdeSpotlight.astro). The launch commands, anchors and pictures are in
// src/lib/profiles.ts. ADE facts follow Editora's user-docs/guide/ade.md.
export default {
  /** The home page's <title> and meta description. */
  meta: {
    title: "Editora: a power-user editor, an IDE and an ADE in one app",
    description:
      "Editora is a fast, keyboard-driven, open-source app for macOS, Windows and Linux with three ways to work: a power-user text editor, a full IDE, and an ADE for running coding agents.",
  },
  /** The "Alpha" pill beside the ADE's name. */
  alpha: "Alpha",
  /** One entry per profile. `verb` is the hero headline's part for it ("Write it."). */
  editor: {
    name: "Editor",
    title: "The power-user editor",
    verb: "Write it",
    forWhom:
      "For people who live on the keyboard and want a fast, quiet text editor that does exactly what they tell it.",
    points: [
      "Every action is a command: bind it, or fuzzy-search it",
      "Emacs, VS Code, Sublime, IntelliJ or CUA keys",
      "Macros, multiple cursors, rectangles, the kill ring",
      "Zen, Expert and Simple UI strip it to the text",
    ],
    /** Beside the launch command (editora --simple). */
    launchNote: "or --zen, --expert",
    /** The chapter header's lead. */
    lead: "A keyboard-first text editor for people who'd rather keep their hands on the keys. Every action is a command you can bind or fuzzy-search, with the editing power of Emacs and the speed to open a multi-gigabyte log.",
    caption: "The command palette, animated. Every action is a command you can search or bind.",
  },
  ide: {
    name: "IDE",
    title: "The IDE",
    verb: "Build it",
    forWhom:
      "For projects: the language intelligence, debugger, Git and tooling of an IDE, without its weight.",
    /** {count}: the number of language servers Editora supports. */
    points: [
      "{count} language servers and step debugging",
      "Git and GitHub through your own CLIs",
      "Project Map, run &amp; test, build tools, HTTP client",
      "Live previews for Markdown, diagrams, CSV, PDF and more",
    ],
    launchNote: "the default window",
    /** {count}: the number of language servers Editora supports. */
    lead: "Open a project and the same editor becomes an IDE: {count} language servers, step debugging, Git and GitHub, run &amp; test, build tools and live previews. Each starts once its tool is installed, and it stays responsive on huge files.",
    caption: "The IDE window: language servers, Git, the debugger and tool windows around your code.",
    alt: "Editora's IDE window editing a Java file, with the project tree, the minimap and a tool window open",
  },
  ade: {
    name: "ADE",
    title: "The ADE",
    verb: "Delegate it",
    forWhom:
      "For running coding agents: many sessions at once, each on a branch of its own, with you reviewing the work.",
    points: [
      "Sessions across projects, each in its own Git worktree",
      "Plan, diff, terminal, tests and problems beside the transcript",
      "Claude Code, Codex, Gemini CLI, Copilot and any ACP agent",
      "Keep or undo hunks, then commit, merge or open a PR",
    ],
    launchNote: "or Ctrl+Alt+A from the IDE",
    lead: "A second window built around agent sessions instead of files. Start several coding agents across your projects, each on a branch of its own, and follow their plans, diffs, terminals and tests while you review what to keep.",
    caption: "The ADE window: agent sessions, each in its own worktree, with the plan beside the transcript.",
    alt: "Editora's ADE window: a sessions sidebar across two projects, an agent's transcript at work in its own worktree, and its plan in the side pane",
  },
  switcher: {
    /** Accessible name of the hero's row of tabs. */
    label: "Editora's profiles",
    /** {name}: a profile's name (Editor, IDE, ADE). */
    more: "More about the {name}&nbsp;&darr;",
  },
  section: {
    heading: "One Editora, three ways to work",
    lead: "Editora scales with the task instead of asking you to pick a tool. Open it as a lean text editor, grow it into an IDE for a project, or hand the work to coding agents in the ADE, all in the same app.",
    /** {name}: a profile's name (Editor, IDE, ADE). */
    explore: "Explore the {name}",
  },
  shared: [
    {
      title: "One app, one install",
      body: "The editor and the IDE are the same window, scaled up or down; the ADE is a second window of the same running Editora.",
    },
    {
      title: "Your settings follow you",
      body: "Keymap, theme, fonts, language servers and agent setup are shared. Learn a key once and it works in all three.",
    },
    {
      title: "Move between them freely",
      body: "Ctrl+Alt+A flips between the IDE and the ADE on the same project, and a file link in a session opens it in the IDE.",
    },
    {
      title: "Still yours",
      body: "No account and no telemetry. AI is off until you turn it on, and the agent is a program you install and choose.",
    },
  ],
  /** The editor chapter's section on Zen, Expert and Simple UI (src/components/ModeLadder.astro). */
  modes: {
    heading: "As much interface as you want",
    lead: "The same window goes from a blank page to a full IDE and back without reopening anything. Zen and Expert hide the interface; Simple UI also switches the heavy features off.",
  },
  /** The IDE chapter's screenshot slideshow. */
  look: {
    heading: "A look at the IDE",
  },
  /** The ADE chapter (src/components/AdeSpotlight.astro). */
  spotlight: {
    shotCaption: "The Diff pane: what the session changed, hunk by hunk, before any of it reaches your branch.",
    shotAlt:
      "The ADE: a finished session's transcript, with Review and Undo for its turn, and the Diff pane showing its branch against master, two files and three hunks",
    points: [
      {
        title: "Many sessions, one list",
        body: "Every agent session across your projects in one sidebar, each with a status: working, waiting on you, done or failed. One key jumps to the next one that needs you.",
      },
      {
        title: "A worktree per session",
        body: "On a Git project each session gets its own worktree and branch, so agents work side by side without touching your checkout or each other.",
      },
      {
        title: "Everything beside the transcript",
        body: "Plan, Diff, Terminal, Files, Run, Problems, PR, Preview, History, Git and Debug panes follow the open session, with badges that say what changed.",
      },
      {
        title: "Review, then take the work",
        body: "Keep or undo each hunk, see which changed lines no test ran, then commit, merge into the base branch, push or open a pull request.",
      },
      {
        title: "Your agent, Editora's tools",
        body: "Claude Code, Codex, Gemini CLI, GitHub Copilot CLI, Qwen Code, OpenCode or any ACP agent, given Editora's diagnostics, code navigation, test results and browser.",
      },
      {
        title: "The IDE is one key away",
        body: "A file link opens it in the IDE at that line. Edits land in your open buffers, undoable, with a Local History copy taken first.",
      },
    ],
    when: {
      heading: "The AI Agent panel or the ADE?",
      lead: "Both run the same agents over the same sessions: a session started in one shows in the other.",
      /** Accessible name of the comparison table. */
      label: "When to use the IDE's AI Agent panel and when to use the ADE",
      ideHead: "The AI Agent panel in the IDE, when…",
      adeHead: "The ADE, when…",
      rows: [
        {
          ide: "You write the code and ask the agent for help on the side",
          ade: "The agent does the work while you watch, answer and review",
        },
        { ide: "One session at a time is enough", ade: "Several sessions run at once, in one project or several" },
        {
          ide: "You want the agent's edits in your open buffers right away",
          ade: "Each session should work on a branch of its own",
        },
      ],
    },
    /** {guide}: the ADE guide's URL; {ai}: the AI guide's URL. */
    note: 'The ADE is <strong>alpha</strong> and in active development. AI is off in a new Editora: turn it on, install an agent, then open the ADE with <code>editora --ade</code> or <kbd>Ctrl+Alt+A</kbd>. Read the <a href="{guide}">ADE guide</a>, or the <a href="{ai}">AI guide</a> for setting up an agent.',
  },
};
