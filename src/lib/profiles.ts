// Editora's three profiles, the story the home page tells: one app that is a
// power-user text editor, a full IDE, and an ADE (agentic development
// environment) for running coding agents. The hero's switcher, the profile
// cards and the three chapters of the home page all read from here, so the
// names, the one-liners and the launch commands cannot drift apart.
//
// The ADE is a second window kind (Editora's docs/decisions/0023); the editor
// and the IDE are the same window, with Simple UI, Zen and Expert stripping it
// down. Keep `status` honest: the ADE is alpha, and until a release ships it
// the card must say so.
import { lspServerCount } from "./editora";

export type ProfileId = "editor" | "ide" | "ade";

export type Profile = {
  id: ProfileId;
  /** Short name, for tabs and the page index. */
  name: string;
  /** The profile's full name, for headings. */
  title: string;
  /** The verb the hero's headline gives it. */
  verb: string;
  /** Who it is for, in one sentence. */
  forWhom: string;
  /** What you get, a few short lines. */
  points: string[];
  /** How to open it. */
  launch: { cmd: string; note: string };
  /** A pill beside the name (the ADE's "Alpha"), or null. */
  status: string | null;
  /** The home-page chapter that tells the rest. */
  anchor: string;
};

export const profiles: Profile[] = [
  {
    id: "editor",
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
    launch: { cmd: "editora --simple", note: "or --zen, --expert" },
    status: null,
    anchor: "editor",
  },
  {
    id: "ide",
    name: "IDE",
    title: "The IDE",
    verb: "Build it",
    forWhom:
      "For projects: the language intelligence, debugger, Git and tooling of an IDE, without its weight.",
    points: [
      `${lspServerCount} language servers and step debugging`,
      "Git and GitHub through your own CLIs",
      "Project Map, run & test, build tools, HTTP client",
      "Live previews for Markdown, diagrams, CSV, PDF and more",
    ],
    launch: { cmd: "editora", note: "the default window" },
    status: null,
    anchor: "ide",
  },
  {
    id: "ade",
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
    launch: { cmd: "editora --ade", note: "or Ctrl+Alt+A from the IDE" },
    status: "Alpha",
    anchor: "ade",
  },
];

/** Where the ADE's user guide lives until a release brings it to the site's docs. */
export const adeGuide = "https://github.com/adriandeleon/Editora/blob/master/user-docs/guide/ade.md";
