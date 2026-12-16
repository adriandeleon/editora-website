---
title: "Editora 0.30.1: a safer Stop on Windows, and a Run menu that knows your language"
seoTitle: "Editora 0.30.1: Windows Stop fix, Run menu"
description: "A fix for Stop on Windows ending programs outside the run, a Run menu that grays what your language or debugger cannot use, and smaller fixes."
date: 2026-12-01
version: "0.30.1"
---

**Editora 0.30.1** is a patch release on top of [0.30.0](/news/2026-12-01-editora-0-30-0-released/).
Windows users should update: it fixes a bug that could end programs outside the run you stopped.
Download it from the [0.30.1 release page](https://github.com/adriandeleon/Editora/releases/tag/v0.30.1),
or on an Apple Silicon Mac with `brew install --cask adriandeleon/tap/editora`.

## Fixed

- **Stopping a run on Windows no longer ends programs outside it.** After a run's own process had
  exited, Windows could hand its process id to another program, and the second sweep of Stop (or of
  closing the window, or of a debug session ending) then force-killed that program's children too.
  Editora now ends only processes started after the run's own. This bug was in every release since
  September.
- **An open submenu closes when you point at a command** in the in-window menu bar.
- **The Markdown and Typst format bar** is as wide as its buttons, not the whole editor.
- A review of one file says "1 file", not "1 files".

## Changed

- **The Run menu grays what your language or debugger cannot use.** Rows that serve one language,
  such as **Debug Main Class (Java)…** or **Attach to Remote Delve (Go)…**, are grayed while a file
  or session of another language is in front, and while a session runs, what its debugger does not
  offer (Smart Step Into, Disassembly, Memory, logpoints…) is grayed with the reason on the row.
- **Tools ▸ Java Toolchain** is lit only in the No Project window and in Java projects.

[More about debugging](/docs/debugging).

The full list is in [What's New](/whats-new/0.30/#0301---2026-12-01).
