---
title: "Editora 0.31.0: the Editora Agent, Spring Boot, and Live Collab"
seoTitle: "Editora 0.31.0: Editora Agent, Spring Boot, Live Collab"
description: "A coding agent built into the editor, Spring Boot projects end to end, editing a project together, code coverage, GitLab, interactive rebase and plugins that bring languages."
date: 2026-12-08
version: "0.31.0"
---

**Editora 0.31.0** is out. It brings a coding agent that works inside the
editor the way you do, Spring Boot from a new project to its running beans,
and Live Collab, for several people editing one project at once.
Download it from the [0.31.0 release page](https://github.com/adriandeleon/Editora/releases/tag/v0.31.0).

## The Editora Agent

- **A coding agent with nothing to install.** Pick **Editora Agent** in
  Settings ▸ AI Agent and give it a DeepSeek, OpenRouter, LM Studio or any
  OpenAI-compatible endpoint and key. It sees what you are looking at (the
  file, the method at the caret, the selection, where the debugger stopped).
- **It works the way you would.** Outline, definition, references and rename
  from the language server, edits that come back with the file's errors and
  warnings, tests run in the Tests window, a failing test debugged under
  Editora's debugger, and Editora's own commands. Running anything asks first,
  in every mode.
- **It answers in the editor:** review comments on lines, a diff to accept or
  reject, or a walk over the Project Map.
- **Secrets stay on your machine.** Keys, tokens and passwords in what it reads
  are replaced by `[REDACTED:…]` before anything goes to the model, and a cost
  cap per chat stops it.

## A first-class AI Agent panel

For every agent, the Editora Agent and Claude Code alike:

- **Each step as a card**, with the files it touched; permission questions in
  the transcript; a turn that changed files ends with **Review**, **Undo**,
  **Keep All** and **Save All**.
- **Agent changes in the gutter.** Every line an agent changed that you have
  not reviewed has an amber mark; **Keep** or **Undo** each change on its own.
- **Chats**, kept between runs, and **chats in worktrees of their own**, so
  several agents can work side by side on their own branches without touching
  your files.
- **Agent layout** (`Ctrl+Shift+H`, or `editora --agent .`) gives the chat the
  whole window, for when you delegate a task rather than code it yourself.
- **Attach files and screenshots**, and **Claude Code on your Claude plan**: the
  official `claude` program, with no adapter to install.

[More about the AI Agent](/docs/ai#ai-agent).

## Spring Boot

- **New Spring Boot Project** from Spring Initializr (or your company's own),
  and **Add Starters** to an existing Maven or Gradle build, shown as a diff
  first.
- **Run and debug** a Spring Boot app from its own run configuration, with a
  **Spring Boot** tool window of request mappings, controllers, services and
  the other Spring stereotypes.
- **Configuration files** complete Spring Boot's keys and every library's, and
  convert between `.properties` and YAML.
- **Spring beans on the Project Map**, with how they are wired, and tools that
  let agents ask the same.
- **Upgrade to the latest patch** from the parent's version in `pom.xml`,
  after a look at the diff.

[More about Spring Boot](/docs/spring-boot).

## Live Collab (beta)

Several people edit the same project at once, each in their own Editora, with
each other's carets and names. A guest joins from an invitation link and an SSH
key, browses the host's project (never what Git ignores, `.env` files or keys),
and gets completion, hover and go to definition from the host's language
server. There is no account and no server of ours: guests connect to the host
directly over TLS, or through an SSH host everyone can reach.

[More about Live Collab](/docs/live-collaboration).

## Tests and coverage

- **Code coverage** from the reports your tools already write (LCOV, Cobertura,
  JaCoCo, Go's cover profile), in the gutter and the status bar, and on the
  Project Map.
- **Run Tests with Coverage** runs the project's tests through its build tool
  and shows the new report.

[More about the test runner](/docs/test-runner).

## Git, GitHub and GitLab

- **Interactive rebase:** pick, reword, squash, fixup, drop and reorder, from
  **Git: Interactive Rebase…** or a Git Log commit.
- **GitLab (alpha):** merge requests, issues, pipelines with their jobs and
  artifacts, and To-Dos, through your own `glab`.
- **GitHub notifications**, and a workflow run's jobs and artifacts.

## The Project Map

Several working sets on one map, TODOs and coverage on files and folders,
override markers, folding in code cards, the debugger's frame chain, and
**Explain with AI** on a card.

## And more

- **An AI menu** and **twelve more AI actions** (Fix, Simplify, Add Types,
  Convert, Add Docs, Generate Tests, Review Selection, Explain Error and more).
- **Plugins are Beta**, and can now bring languages and language servers, and
  decorate files (plugin API level 2). Plugins built for level 1 keep loading.
- **Language servers:** restart one server, a status item that says what it is
  doing, server and debug adapter logs, your own servers in Doctor, and format
  on save for every server.
- **Emmet** in HTML, **HTML templates** (Jinja, Twig, ERB and more), and a
  **Jupyter notebook preview**.
- **Update Editora** tells how this copy was installed and gives the command
  or the download for it.
- **Faster startup:** about 60 ms sooner, and on macOS the window builds
  sooner and a maximized window opens half a second sooner.

The full list is in [What's New](/whats-new/0.31/#0310---2026-12-08).
