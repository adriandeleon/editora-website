---
title: "Zen mode"
group: "Customization & extensibility"
order: 3
beta: false
summary: "Hides every bar, the line numbers, and the minimap, leaving only the text. Everything you have switched on keeps running."
description: "Zen mode hides every bar, the line numbers and the minimap, leaving only the text, while every feature and keybinding keeps working."
alt: "Zen mode: a Java file with no menus, tabs, toolbars or status bar around it"
---

Zen mode leaves only the text of the file. It hides the menu bar, toolbar, tab bar, breadcrumb, tool-window stripes, and status bar, along with the line numbers, the minimap, the rulers, and the indent guides. Fold markers stay in the margin.

Nothing is switched off. Language servers, Git, and every command and keybinding keep working, so the palette (`M-x` in the Emacs keymap) and your chords still reach everything while the interface is hidden.

- Toggle it with `C-c z` in the Emacs keymap, with **View: Toggle Zen Mode** from the palette, from **Settings → Interface → Modes**, or start in it with the `--zen` flag.
- A small floating **Z** button in the corner turns it off again.
- It applies to one window and never changes your saved settings, so the interface comes back as you left it.
- Zen and [Expert mode](/features/expert-mode/) are mutually exclusive: turning one on turns the other off.

The other three ways to run the editor are [Expert mode](/features/expert-mode/), [Simple UI mode](/features/simple-ui-mode/), and the [full IDE](/features/full-ide/).

See the [Focus modes guide](/docs/workspace-layout/#focus-modes).
