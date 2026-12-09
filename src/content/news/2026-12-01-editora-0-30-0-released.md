---
title: "Editora 0.30.0: Vim mode, code review in the editor, and agents you can check"
seoTitle: "Editora 0.30.0: Vim mode, code review, agents"
description: "Vim mode (alpha), review comments and pull request line comments, MCP agents that propose edits and ask first, inline suggestions, inline breakpoints, Dutch and Polish."
date: 2026-12-01
version: "0.30.0"
---

**Editora 0.30.0** is out. It brings Vim's modal editing over any keymap,
code review on the lines of your own files and of GitHub pull requests, and a
way of working with AI agents where you see each change before it lands and
can take back what an agent did.
Download it from the [0.30.0 release page](https://github.com/adriandeleon/Editora/releases/tag/v0.30.0).

## Vim mode (alpha)

- **Vim's modes over the keymap you use.** Normal, insert, replace and visual
  (character, line and block) modes, counts, registers, operators with
  motions and text objects (`ciw`, `dap`, `yi(`), `.`, macros, marks, `/` and
  `*` with Vim's patterns, and the `:` command line with ranges, `:s` (with
  the `c` flag), `:g`, `:sort` and `:normal`. It is checked against Neovim on
  345 recorded cases. Everything Vim does not take keeps the keymap's chords.
- **Your vimrc.** `~/.editora/vimrc` reads `set`, `let mapleader`, the whole
  `map` family (`<expr>` mappings and `cmap` included) and `source ~/.vimrc`,
  and a mapping can run any Editora command.
- **Built in:** vim-surround, sneak and easymotion, `=` to reindent, several
  carets, `Ctrl-W` window moves, `j`/`k` in tool windows, and Vim's modes in
  the commit message and other text areas.

Turn it on in Settings ▸ Keymaps ▸ Vim, with **Keymap: Toggle Vim Mode
(Alpha)**, or with the Welcome page's **Vim** choice. Vim mode is alpha: it is
new and has rough edges, so please report what behaves unlike Vim.

![Shelf.java in Vim mode: lines 42 to 44 selected in visual line mode, and the status bar's command line reading :'<,'>s/total/sum/g with the selection's range filled in](/screenshots/news/vim-mode.png "Visual line mode, then a colon: the command line starts with the selection's range, as in Vim.")

[More about Vim mode](/docs/vim).

## Code review in the editor

- **Review comments.** **Add Review Comment** on lines of a repository's
  files, or **Suggest Change** with new text. Threads follow their lines as you
  edit, open a card to reply, resolve, dismiss or apply the suggestion, and
  turn outdated when their lines are gone. **Review Comments** lists them.
- **Pull request line comments.** A GitHub pull request's file diff shows
  its review threads on their lines; reply, resolve, or draft new comments and
  send them with **Submit review…**.
- **Reviews you can work through.** Mark files viewed, see the files in the
  order to read them (source, then tests, then the rest, with generated files
  tucked away), open what changed since your last review, and ask the AI for a
  walkthrough of the change.
- **Code intelligence in diffs.** Hover, Go to Definition, Find References
  and Reveal in Map work on both sides of a diff, on the revision's own lines
  too.

![Shelf.java with a review comment on line 50, shown at the end of the line, and its card open below: the file and line, the state Open, the comment Round the subtotal to cents before it goes into total., a reply box, and Reply, Resolve, Dismiss…, Apply Suggestion, Fix with Agent, Edit and Delete](/screenshots/news/review-comment.png "A review thread on line 50, opened as a card.")

[More about code review](/docs/code-review).

## Agents you can check

- **`editora mcp`.** Add Editora to Claude Code once with
  `claude mcp add --scope user editora -- editora mcp`, and it keeps working
  after Editora restarts. Settings ▸ MCP Server's **Copy Connect Command**
  copies the line.
- **Proposed edits, and asking first.** An agent's edits are shown as a diff
  to accept, change or reject, and each command it runs is asked about first
  (**Run**, **Always Allow**, **Don't Run**). Both are on by default, for
  existing installs too.
- **Review and revert what an agent changed.** **Agent: Review Changes** shows
  what an AI Agent turn or a run of MCP edits changed, and **Revert Turn** puts
  it back. Claude Code running in a terminal shows up the same way, through the
  Claude Code plugin's hooks.
- **Agents in code review.** Over MCP an agent reads the review threads, leaves
  findings on lines with a severity, and resolves the ones it fixed; **Fix with
  Agent** sends a thread back to the AI Agent panel.
- **More to work with.** MCP tools for definitions, references, hover,
  workspace symbols, Local History, test results and the paused debugger;
  slash commands in Claude Code; a Claude Code plugin; a Claude Desktop
  extension; and Claude Code's `/ide` connection (experimental).

![A Proposed: Shelf.java tab: Claude Code proposes this change to Shelf.java, with its reason, a Why not? field and Edit, Reject and Accept buttons, above a side-by-side diff where line 50 gains Math.round(… * 100) / 100.0](/screenshots/news/mcp-proposed-edit.png "An agent's edit waits as a diff until you accept, edit or reject it.")

![The MCP agent: changes (2 files) tab: a Revert Turn button, the two changed files Pricing.java and Shelf.java with checkboxes to mark them viewed, and the diff of Pricing.java before the agent and in the working tree](/screenshots/news/agent-review-changes.png "Agent: Review Changes: what the agent changed, file by file, and Revert Turn.")

[More about MCP](/docs/mcp) and [the AI Agent](/docs/ai).

## Language servers

- **Inline suggestions** from a server that offers ghost text, such as the
  Copilot language server: Tab accepts, Escape dismisses, Ctrl+Right (Option+Right
  on macOS) takes one word.
- **A colour picker** on CSS colour swatches, writing the colour in any form
  the server offers.
- **Paired tags renamed by the server**, in HTML, XML, Astro, JSX and TSX.
- **Inlay hints** you can hover, Ctrl/Cmd-click, and double-click to write
  into the code.
- **One server for several roots** (Pyright, gopls, rust-analyzer), and
  whole-project problems from servers that report them on request.

[More about language servers](/docs/lsp).

## The debugger

- **Inline breakpoints** stop at the caret's place on a line, such as the
  second call of `load(); render(items);`.
- **The Debug console** opens objects in place, folds `console.group`, and
  links each line to the code that printed it.
- **Conditions on exception filters**, inline values from the language server,
  **Terminate Thread**, and data breakpoints at an address.
- **Remote programs:** attach to Delve's headless server, and C, C++ and Rust
  programs built on another machine map their sources to yours.
- **Phoenix, Rack and Sinatra** servers run and debug from F5, and EEx and
  HEEx templates are coloured as Elixir and HTML.

[More about debugging](/docs/debugging).

## Safer by default

- The update check now asks on the Welcome page before Editora contacts GitHub
  for the first time.
- More language servers, and a repository's own Git filter drivers, wait until
  you trust the folder.
- Downloaded language servers and debuggers are checked against their
  publisher's SHA-256 before they install.
- Import Configuration no longer changes security settings or plugin consent.

## And more

- **Dutch and Polish:** Settings ▸ Appearance ▸ Language offers Nederlands
  and Polski.
- **Pick your keymap on first launch:** the Welcome page asks which keys your
  fingers know.
- **Go to File** (Ctrl+Shift+N in IntelliJ's keymap, Ctrl+P in VS Code's and
  Sublime's) searches the whole project, and **Save As** completes folders.
- **Less memory on Linux:** the `.deb`, tarball and AppImage start Editora with
  `MALLOC_ARENA_MAX=2`, about a seventh less resident memory on a big project.
- **Plugins** get a versioned API jar to compile against, keep working across
  Editora releases while their API is there, and are now marked Alpha.
- When JavaFX falls back to drawing on the CPU, the status bar and Doctor say
  so.

The full list is in [What's New](/whats-new/0.30/#0300---2026-12-01).
