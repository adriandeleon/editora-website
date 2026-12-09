// "Uses the tools you already have" on the home page (src/components/ToolBelt.astro).
// The tools' own names (git, gh, ripgrep, mmdc…) stay as they are.
export default {
  /** What each external tool is used for. */
  tools: {
    git: "Version control, blame, diffs",
    gh: "Pull requests, issues, CI runs",
    ripgrep: "Faster Find in Files",
    /** {count}: the number of language servers Editora knows. */
    languageServers: "{count} language servers",
    languageServersNote: "Completion, diagnostics",
    debugAdapters: "Debug adapters",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# and more",
    /** mmdc, the Mermaid CLI. */
    mmdc: "Mermaid diagrams",
    /** dot / plantuml. */
    diagrams: "Graphviz and PlantUML",
    typst: "Typst documents",
    /** mvn / gradle / npm. */
    builds: "Builds, tests, tasks",
  },
  reasons: {
    versions: {
      title: "Your versions, your config",
      body: "The git you already configured, the language server your project pins, the build wrapper the repo ships. No second copy drifting out of date.",
    },
    inTheWay: {
      title: "Nothing you can't use is in the way",
      body: "Git, Mermaid, the diagram tools and Typst stay hidden until their tool is detected, so the interface only shows what works on your machine. Language servers and debuggers start once they are installed, and a banner offers the missing ones.",
    },
    smaller: {
      title: "A smaller app",
      body: "No bundled toolchains to inflate the download or go stale, and nothing extra to trust. The tools are the ones you already installed.",
    },
  },
  doctor: {
    /** The Doctor screen's name, as the app labels it. */
    heading: "Doctor",
    health:
      "Because the tools live outside the app, Editora ships a health screen that shows exactly what it found. Every integration is listed with its version and resolved path, warnings for anything half-configured (a <code>gh</code> that isn't signed in, a JDK too old to run a file), and a red row for what's missing.",
    /** <strong>Install…</strong> is the button's label in the app. */
    install:
      "Missing tools that Editora knows how to fetch get an <strong>Install…</strong> button right there, and the whole screen re-checks live, without a restart.",
    /** {command}: the View: Doctor command's title, in bold. */
    run: 'Run it from the palette: {command} &middot; <a href="/features/doctor">More about Doctor</a>',
    alt: "Editora's Doctor screen at its Build Tools section: Maven, npm, Cargo, Go, Clojure CLI, Leiningen and jkit found, five more not installed",
  },
};
