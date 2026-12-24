---
title: "MCP server"
group: "Customization & extensibility"
order: 8
beta: true
summary: "Lets an AI agent such as Claude Code read what is open in Editora, propose edits you accept or reject, and take part in code review. Loopback only, asks before it acts, off by default."
description: "A loopback-only MCP server inside Editora: agents such as Claude Code read editor state, propose edits, run commands you approve and leave review comments."
alt: "Settings → MCP Server with the loopback MCP server turned on"
---

The MCP server lets an AI agent such as Claude Code work with the editor you have open. The agent sees your files, problems and Git status, and acts through Editora's own commands, where you can see and undo what it does.

## Set up once

- **One command for Claude Code**: `claude mcp add --scope user editora -- editora mcp`. It finds the running editor by itself and keeps working after Editora restarts. **Copy Connect Command** in **Settings → MCP Server** copies the line.
- **Claude Desktop** installs Editora's tools from an extension, and a Claude Code plugin adds review skills and slash commands.

## What an agent can do

- **Read live state**: open files with unsaved text, the selection, diagnostics, symbols, definitions, references and hover, Git status, Local History, test results and the paused debugger.
- **Watch resources**: it is told when a file opens or closes and when a watched one changes.
- **Propose edits**: an edit opens as a diff with the agent's reason, and you accept, change or reject it.
- **Run commands you approve**: each command it runs is asked about first, with **Always Allow** for one you trust.
- **Take part in code review**: list review threads, leave findings on lines, reply, and resolve what it fixed.
- **Refactor and debug**: rename a symbol, apply a quick fix or format through the language server, and run a failing test under the debugger.

## Stays in your hands

- **Asking is the default.** Edits are proposed and commands are asked about first, also on installs from before this was added. An agent cannot switch either off.
- **Undo what it did.** **Agent: Review Changes** shows what a run of agent edits changed, and **Revert Turn** puts it back.
- **On this computer only.** The server listens on loopback, needs a token, and refuses requests from web pages.
- **Out of private places.** Edits refuse Editora's config folder, a project's own `.editora/` folder and version-control folders such as `.git/`, and no tool reads an encrypted file.

**Off by default.** Turn it on in **Settings → MCP Server** or with **View: Toggle MCP Server**, and accept the security notice. See the [MCP server guide](/docs/mcp/#enabling-and-connecting).
