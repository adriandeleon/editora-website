---
title: "Editora 0.32.0: the ADE, a window for agent sessions"
seoTitle: "Editora 0.32.0: the ADE, a window for agent sessions"
description: "A second window for running several coding agents at once, agents that refactor and debug, an Activity tab, three new languages and lighter Java projects."
date: 2026-12-24
version: "0.32.0"
---

**Editora 0.32.0** is out. Its main addition is the **ADE** (alpha), a second
kind of window for running coding agents: several sessions at once, each on a
branch of its own, with everything you need to check their work beside the
transcript. Download it from the
[0.32.0 release page](https://github.com/adriandeleon/Editora/releases/tag/v0.32.0).

## The ADE (alpha)

The IDE window is built around your files. The ADE is built around **agent
sessions**, for when the agent does the work and you watch, answer and review.
It runs the same agents as the AI Agent panel, over the same sessions, and a key
takes you from one window to the other. It stays idle until you turn AI on.

![The ADE window: the sidebar lists a session that needs an answer first, then four more under two folders; the open session is working, with its tasks pinned above the transcript, and the Plan pane on the right shows two of four tasks done](/screenshots/news/ade-window.png "Five sessions in two folders: one waiting on you, one working, three done.")

- **Several sessions at once**, across projects, in one list that shows which
  are working, waiting on you or done. In a Git repository each new session gets
  **a worktree of its own** by default, so agents stay out of each other's way
  and out of your files.
- **Start from an issue.** Pick a GitHub or GitLab issue: its text goes with the
  first prompt, the branch is named after it, and the pull request closes it.
- **Side panes** beside the transcript: plan, diff, terminal, files, runs and
  tests, problems, pull request, browser preview, history, Git and debugger. Move
  or hide the ones you don't use.
- **A tray icon** shows how many sessions are waiting on you, and can keep them
  working after you close the window. It has not yet been tried on Windows and
  macOS.

Open it with **Window: Open ADE** (`Ctrl+Alt+A`, or `⌥⌘A` on a Mac), or with
`editora --ade`.

## Checking what an agent did

- **Checked or not verified.** Every turn that changed code says whether the
  agent ran a build, a test or another check after its last edit.
- **AI Review** in the Diff pane has a second, read-only agent review the
  changes. Its findings appear under their lines, each with **Fix** and
  **Dismiss**.
- **Outside the task** lists changed files that look unrelated to what you asked,
  before you commit.
- **Rewind covers every change.** In a Git repository it also puts back files the
  agent changed with a shell command. **Edit and rerun** and **Fork from here**
  start again from any prompt.
- **Outward actions ask first.** With Claude Code and the Editora Agent,
  publishing a package, deploying, merging a pull request or pushing another
  branch waits for your answer in every mode.
- **Looks stuck** marks a session that repeats itself, and offers to nudge or
  stop it.

![A finished session beside its Diff pane: the turn's last line reads Checked, and under the added line return Integer.parseInt(text.strip()) a finding marked Important, correctness, says that text.strip() fails when text is null](/screenshots/news/ade-ai-review.png "An AI Review finding under its line. The turn itself is marked Checked, because the tests ran after the last edit.")

[More about the ADE](/docs/ade).

## Agents refactor and debug

Editora's [MCP server](/docs/mcp) lets an agent rename a symbol, apply a quick
fix or format a file through the language server, rather than edit each use by
hand, with a preview while Editora asks before applying edits. Agents can also run
a failing test under the debugger and read its values, from Claude Code, Codex or
any other MCP client.

**If you use Claude Code through its ACP adapter,** install the new one:
`npm install -g @agentclientprotocol/claude-agent-acp`. Editora no longer runs
the deprecated `claude-code-acp` by default. A command you set yourself is kept.

## Activity

**View: Activity** opens a tab with what Editora is running and what it costs:
its own memory, CPU and UI delay, and every language server, terminal, build and
agent it started. Stop or restart one from its row, or copy the whole report for
a bug report.

![The Activity tab: cards for CPU, memory, heap and UI thread delay above Stop, Restart, Cancel Task and Copy Report buttons, and a list with Editora itself and a terminal's bash, each with its PID, CPU, memory and time](/screenshots/news/activity.png "Activity with a terminal open.")

[More about Activity](/docs/activity).

## Eleven languages

The interface now also comes in **Russian, Simplified Chinese and Hindi**. The
Spanish, Portuguese, French, Italian, German, Dutch and Polish interfaces now use
one word for each thing. The translations are machine-made and await review by
native speakers, so corrections are welcome.

![Editora in Simplified Chinese: the menus, the Project panel, the tool window buttons and the status bar are translated around Shelf.java](/screenshots/news/chinese-ui.png "The interface in Simplified Chinese.")

## Lighter Java projects

- **One shared library index.** Each further Java project or worktree adds about
  18 MB instead of 153 MB.
- **Less memory while indexing.** On Editora's own repository, a first index peaks
  at 1.3–1.6 GB instead of 1.9 GB.
- **Heavy language servers take turns,** so with several projects open the first
  one's errors show in seconds instead of minutes.

## And more

- **Fold the Markdown preview's sections**, together with the editor's in Split
  view.
- **A shorter AI menu**, with the everyday actions at the top.
- **Trust you revoke stays revoked.** A folder reached through a symbolic link
  could stay trusted after you revoked it. If you revoked one before, check
  **Trusted Folders** in Settings after updating.
- **Undo for agents that write files themselves**, such as Codex and OpenCode.
- **Python sub-projects** with a virtual environment of their own no longer show
  false import errors.
- **Attach to Remote Program…** no longer gives up on a good connection.

The full list is in [What's New](/whats-new/#0320---2026-12-23).
