// The home page (src/views/Home.astro). Its components have sections of their
// own (palette, modes, toolbelt, languages, keymaps, themes, map, speed,
// carousel, toc).
import { whatsNew } from "../../../lib/whatsnew";

export default {
  hero: {
    logoAlt: "Editora logo",
    title: "IDE power at text-editor speed",
    tagline:
      "A keyboard-driven editor where every action is a command, a keystroke or a fuzzy command-palette search away. Pick your keymap (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) or bind your own. Fast and quiet: no accounts, no telemetry.",
    download: "Download",
    seeIt: "See the editor",
    free: 'Free and open source for macOS, Windows and Linux. <a href="#download">Other platforms and packages</a>',
    mediaCaption: "The command palette, animated. Every action is searchable and rebindable.",
  },
  badges: {
    license: "MIT License",
    github: "Open source on GitHub",
    /** The CI badge's text before the build status has loaded (it is hidden until then). */
    ci: "build",
    /** The CI badge when the latest build on master passed. */
    ciPassing: "build passing",
    /** The CI badge when the latest build on master failed. */
    ciFailure: "build failure",
    /** The CI badge for any other result; {status} is GitHub's English word for it. */
    ciOther: "build {status}",
  },
  seeIt: {
    heading: "A look at the editor",
    lead: "The actual editor, not a mockup: the code, the Project Map, Git, the HTTP Client and more. Click a picture to see it full size.",
  },
  why: {
    heading: "Why Editora",
    lead: "A keyboard-first editor for people who'd rather keep their hands on the keys. Free, open source, and the same on macOS, Windows, and Linux.",
    pillars: {
      keyboard: {
        title: "Keyboard-first",
        body: "Every action is a command you can bind or fuzzy-search. There are five rebindable keymaps: Emacs, VS&nbsp;Code, Sublime, IntelliJ, and CUA. Macros, multiple cursors, and a prefix argument are built in.",
      },
      ide: {
        title: "A full IDE, no bloat",
        /** {count}: the number of language servers Editora supports. */
        body: "{count} language servers and step debugging (each starts once its tool is installed), git &amp; GitHub, run &amp; test, all in one app that stays responsive on huge files. It needs no account or subscription and sends no telemetry.",
      },
      previews: {
        title: "Previews everything",
        body: "Markdown, Mermaid, CSV grids, diagrams, PDFs, and more (15+ formats in all) render live beside the source, without an external browser.",
      },
    },
    modes: {
      heading: "One editor, four ways to run it",
      lead: "Editora scales with the task instead of asking you to pick a tool. The same app goes from a blank page for writing to a full IDE and back without reopening anything.",
    },
    cta: {
      button: "Download Editora",
      text: 'Free and open source, for macOS, Windows, and Linux. <a href="/compare">See how it compares</a>.',
    },
    tools: {
      heading: "Uses the tools you already have",
      lead: "Editora doesn't bundle its own copy of your toolchain. It shells out to the CLIs already on your machine, so you get your versions and your config. Git, Mermaid, the diagram tools, Typst, language servers and debuggers stay out of sight until their tool is found.",
    },
  },
  latest: {
    heading: "Latest news",
    all: "All news",
    beta: "Beta",
  },
  whatsNew: {
    heading: "What's new",
    lead: 'A few of the most recent changes. See <a href="/whats-new">everything that\'s shipped</a>.',
    /** Between a highlight's title and its detail: "Code coverage: Your tools' LCOV…". */
    separator: ": ",
    more: "Show more &rarr;",
    /**
     * The current release's highlights, keyed by each entry's `key` in
     * src/lib/whatsnew.ts (the English source, rewritten every release). Translate
     * the title and detail (HTML) of each; a key that is not here shows in English.
     */
    items: Object.fromEntries(
      whatsNew.map((n) => [n.key, { title: n.title, detail: n.detail }]),
    ) as Record<string, { title: string; detail: string }>,
  },
  features: {
    heading: "Features",
    /** {count}: the number of features. */
    all: "All {count} features &rarr;",
    lead: 'A few highlights. The <a href="/features">features page</a> has every one, grouped by what you are doing.',
    /** Accessible name of the row of links to the feature groups. */
    areas: "Feature areas",
  },
  languages: {
    heading: "Works with your stack",
    /** {count}: the number of language servers Editora supports. */
    lead: "Syntax highlighting for dozens of languages, and completion, go-to-definition, and diagnostics from {count} language servers. Live previews cover the formats you read most.",
  },
  keymaps: {
    heading: "Your keymap, your keys",
    lead: "Bring the muscle memory you already have. Pick a keymap and every shortcut follows, or rebind any command to whatever you like.",
  },
  themes: {
    heading: "Make it yours",
    lead: "Ships with 25+ editor themes (and you can add your own). Try a few here and the whole site recolors to match.",
  },
  performance: {
    heading: "Built for speed",
    lead: "Editora keeps the UI thread free. Work happens incrementally, off the UI thread, and only on what is visible.",
    stats: [
      {
        stat: "Off the UI thread",
        body: "Tokenizing, parsing, and search run in the background, so the editor never blocks while you type.",
      },
      {
        stat: "Large files stay smooth",
        body: "200,000 lines or 16 MB+ turns off highlighting and the minimap; 50 MB+ opens read-only with a capped load so a multi-GB log can't exhaust memory.",
      },
      {
        stat: "Incremental everything",
        body: "Edits re-tokenize only from the changed line; overlays and the gutter redraw just the visible lines, coalesced to one pass per frame.",
      },
      {
        stat: "Bounded memory",
        body: "Capped undo history and capped loads keep memory predictable, even on huge files.",
      },
    ],
  },
  download: {
    heading: "Download",
    lead: "Native installers for macOS, Windows, and Linux are attached to each release, along with runnable jars for Windows and Linux (they need JDK&nbsp;25).",
    /** What each platform gets, beside its name. */
    platforms: {
      macos: "DMG installer (x64 / arm64), or Homebrew on Apple Silicon",
      windows: "MSI installer (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), or apt on Debian and Ubuntu",
    },
    button: "Download",
    /** {os}: macOS, Windows or Linux. The download buttons once the visitor's OS is known. */
    buttonFor: "Download for {os}",
    /** {os}: macOS, Windows or Linux; {version}: the release tag, e.g. v0.31.0. */
    buttonForVersion: "Download for {os} ({version})",
    /** Accessible name of the arrow button that opens the list of every build. */
    toggle: "Show downloads for all platforms",
    /** The entries of that list, one per build. */
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "All releases",
    sub: "Native installer (bundles a Java runtime, nothing else to install), or a runnable jar for <code>java -jar</code> on JDK&nbsp;25.",
    packages:
      'On a Mac with Apple Silicon you can also install it with Homebrew: <code>brew install --cask adriandeleon/tap/editora</code>. On Debian and Ubuntu, add the <a href="https://vitrina-project.dev">Vitrina</a> apt repository and run <code>sudo apt install editora</code>; both keep Editora up to date for you.',
    /** {docs}: the URL of the install steps in the guide. */
    installSteps:
      '<a href="{docs}">Install steps for every package</a>: which file to pick, the tarball and AppImage, adding the apt repository, and checking that it runs.',
    /** {docs}: the URL of the guide's section on checking a download. */
    signing:
      'The macOS app is signed and notarized by Apple, and the Linux packages and jars (.deb, .rpm, AppImage, tar.gz, .jar) come with OpenPGP signatures. Every file is listed in <code>checksums_sha256.txt</code> and has a build provenance attestation (<a href="{docs}">checking a download</a>). The Windows installer is unsigned: if SmartScreen appears, choose <em>More info → Run anyway</em>.',
  },
  quickstart: {
    heading: "Build &amp; run from source",
    lead: "Requires JDK&nbsp;25+. A Maven wrapper is bundled, so no local Maven install is needed.",
    /** The title bar of the terminal window drawn around the commands. */
    terminal: "terminal",
    builtNote:
      "Built in the open with the help of AI coding tools. Every change lands as a reviewed, tested commit on GitHub.",
  },
};
