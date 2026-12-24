// The "How Editora compares" page (src/views/Compare.astro). Editor names,
// versions and the benchmark machine's specifications stay as they are.
export default {
  title: "How Editora compares — Editora",
  description:
    "How Editora compares to VS Code, IntelliJ IDEA, and Emacs, including startup measurements we ran ourselves and the method behind them.",
  heading: "How Editora compares",
  lead: "Editora does not try to replace every editor for every person. This page covers where it differs, where it does not, and what we measured.",

  startup: {
    heading: "Startup, measured",
    /**
     * {month}: the month the figures were taken ("October 2026"); {version}:
     * the Editora version measured; {rerun}: the rerun sentence below, or
     * nothing when the figures are for the current version.
     */
    intro:
      "These measurements were taken in {month} on Editora&nbsp;{version}.{rerun} Both tables are the median of timed runs on the one machine below, with every editor fully quit between runs and launched the same way. The clock starts at launch and stops when a window owned by that editor carries the file's or project's name in its title.",
    /** {version}: the current Editora version. */
    rerun: "They have not been re-run on Editora&nbsp;{version} yet.",
    others:
      "Sublime Text and Zed are fast editors too; they were not part of this benchmark, so these figures say nothing about them.",
    /** The labels of the benchmark machine's specifications (their values stay in English). */
    machine: {
      Model: "Model",
      Chip: "Chip",
      Memory: "Memory",
      Storage: "Storage",
      OS: "OS",
      Displays: "Displays",
      Power: "Power",
    },
    oneMachine:
      "One machine is the point — every figure here is comparable with every other figure here, and with nothing else. A different Mac, a different macOS, a laptop on battery or one driving an external display will all give different numbers.",
    replaced:
      "They replace a set taken in July&nbsp;2026 with a much coarser harness, and the two sets are not comparable.",
  },

  table: {
    editor: "Editor",
    median: "Median",
    range: "Range",
    /** A run time's spread: {lo} fastest, {hi} slowest, e.g. "0.51s to 0.53s". */
    span: "{lo} to {hi}",
    /** A duration in seconds; {n} is the number, e.g. "0.52". */
    seconds: "{n}s",
  },

  file: {
    heading: "Opening a single file",
    /**
     * {lead}: Editora's lead over VS Code in ms; {window}, {paint}: when
     * Editora's window appears and when it paints its first frame, in ms.
     */
    note: "Five runs each, opening a 710-line Markdown file with no project loaded. Editora is ahead of VS Code by {lead}&nbsp;ms, and the two spreads do not overlap, so the order is real — but it is a sixteenth of a second, which nobody will feel. What this does not show is the file's text arriving: Editora's own instrumentation puts its window at {window}&nbsp;ms and its first painted frame at {paint}&nbsp;ms on this fixture, and VS Code and IntelliJ have a gap of their own that we cannot see from outside.",
  },

  project: {
    heading: "Opening a project folder",
    /**
     * {hi}, {median}, {lo}: IntelliJ's three run times; {warmupEditor}: the
     * editor whose warm-up run is quoted; {warmup}: that run's time;
     * {settled}: its median.
     */
    note: "Three runs each, opening a 117&nbsp;MB source repository of 3,680 files (a clean clone of Editora's own). Treat IntelliJ's figure as the roughest of the six: its three runs came in at {hi}, {median} and {lo}, a spread far wider than its median is precise. The discarded warm-up runs are a better illustration still — {warmupEditor}'s was {warmup} against the {settled} it then settled to, so a cold first open of a project is a different measurement from any of these.",
  },

  method: {
    heading: "How the measurement works",
    watcher:
      "Each editor is quit, the machine is left to settle, then the app's binary is launched with the file or folder as an argument. A watcher polls the window server every 5&nbsp;ms until that editor owns an on-screen window whose title names the file or project, and that is the moment recorded. A discarded warm-up run precedes the timed ones, so every editor is measured with a warm page cache.",
    anyWindow:
      "Waiting for <em>any</em> window would be easier, but it would give the wrong answer. IntelliJ puts up a splash window and then a welcome window titled only <code>IntelliJ IDEA</code> well before its editor exists, and timing either would have understated it by seconds. Matching on the window title is the only definition that means the same thing across an Electron app, a JetBrains IDE, and a JavaFX app.",
    flags:
      "Each editor needs one flag to open only what is under test and restore nothing else: Editora is given <code>--no-session --new-instance</code>, and the project run also <code>--project</code>, because a bare folder argument leaves its title at plain <code>Editora</code> with no project name to match. VS Code gets <code>-n --disable-workspace-trust</code>. IntelliJ takes no such flag, so the project folder was added to its trusted paths beforehand rather than having a trust dialog block the run.",
    /** {gap}: the time between Editora's window appearing and its first painted frame, in ms. */
    limits:
      "A window appearing is not the same as the file being readable in it, and this measures the former. For Editora the difference is roughly {gap}&nbsp;ms; for the other two it is unmeasurable from outside, so the figures are an early bound for all three rather than a like-for-like account of when you can start reading. Nor are they a cold boot, a measure of when indexing finishes, or a claim about your hardware: they are relaunches on one machine, and all three editors keep working in the background after their window arrives.",
  },

  /** The comparison table: what each row is about, Editora's side and the others' side. */
  strengths: {
    heading: "Where each one is strong",
    rows: {
      keybindings: {
        what: "Keybindings",
        editora:
          "Five complete keymaps (Emacs, CUA, Sublime, VS Code, IntelliJ), every command rebindable, and a built-in Vim mode (alpha) over any of them",
        others:
          "VS Code and IntelliJ can each install the other's keymap, or Vim emulation, as an extension or plugin; Emacs is its own thing entirely, with Evil for Vim keys",
      },
      commands: {
        what: "Reaching a command",
        editora:
          "Everything is a registered command with an id, reachable by chord or fuzzy M-x search. No hidden actions",
        others:
          "Emacs's M-x is where the idea comes from. VS Code's Command Palette and IntelliJ's Find Action are close in spirit",
      },
      modes: {
        what: "Interface range",
        editora:
          "Four modes in one app, from Zen (bare text) to a full IDE, each a palette command away (Zen and Expert also have a chord in the Emacs keymap)",
        others:
          "VS Code has a Zen mode, IntelliJ has Zen and Distraction-free modes, and Emacs can be configured down to bare text",
      },
      languages: {
        what: "Language support",
        /** {count}: the number of language servers. */
        editora: "{count} language servers, found on your PATH or installed by Editora from Settings",
        others:
          "VS Code's extension marketplace is far larger. IntelliJ's Java and Kotlin tooling is deeper than anything here",
      },
      debugging: {
        what: "Debugging",
        editora:
          "Step debugging for Java, Python, JavaScript and TypeScript, Go, Rust, C and C++, C#, Ruby, PHP and more, through the Debug Adapter Protocol. Groovy, Kotlin and Clojure run on Editora's own JVM debugger, and most other adapters install from Settings → Debugging",
        others:
          "VS Code debugs most languages through extensions. IntelliJ IDEA debugs Java and Kotlin built in, and its paid Ultimate edition and plugins reach further. Emacs uses dap-mode or dape",
      },
      account: {
        what: "Account and telemetry",
        editora: "None. No sign-in, no usage reporting, no subscription",
        others:
          "VS Code collects telemetry by default (it can be turned off). IntelliJ IDEA's core is free, and its Ultimate features need a paid subscription",
      },
      extensibility: {
        what: "Extensibility",
        editora: "A plugin API and a signed registry, small by comparison",
        others: "Tens of thousands of extensions for VS Code, a mature plugin market for IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "When Editora is probably the wrong choice",
    extension:
      "You want a specific extension. Editora's plugin registry is small, and VS Code almost certainly has what you are looking for.",
    refactoring:
      "You do heavy Java or Kotlin refactoring. IntelliJ's static analysis and refactoring tools go well beyond what a language server exposes.",
    emacs:
      "You already have a tuned Emacs configuration. Editora borrows the editing model, not the extensibility; nothing here replaces Elisp.",
  },

  fits: {
    heading: "When it fits",
    text: "You keep your hands on the keys and want every action to be a command you can find or rebind. You want language servers, a debugger, git, and live previews without an account or a subscription. And you want an editor that can be a bare page for writing and a full IDE for the same project ten seconds later.",
    /** {repo}: the source repository's URL. */
    links: '<a href="/#download">Download Editora</a> or <a href="{repo}">read the source</a>.',
  },
};
