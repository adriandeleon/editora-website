---
title: "Keymaps your way"
group: "Keyboard & commands"
order: 2
beta: false
summary: "Pick <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong>, or <strong>IntelliJ IDEA</strong>, add <strong>Vim mode</strong> over any of them, and rebind any command in the keybinding editor (multi-key chords like <kbd>C-x C-s</kbd> supported)."
description: "Five complete keymaps (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) switched live, Vim mode over any of them, and a keybinding editor for multi-key chords."
alt: "The Keymap: Select picker offering Emacs, CUA, Sublime Text, Visual Studio Code and IntelliJ IDEA"
---

Bring the keys your hands know. Editora ships five complete keymaps, Emacs by default, plus CUA, Sublime Text, VS Code and IntelliJ IDEA, and every one reaches every command.

## Pick a keymap

- **Switch live**: choose one in **Settings → Keymaps** or with **Keymap: Select…**, with no restart.
- **Nothing stranded**: each keymap binds the same commands, so switching changes the keys, not what you can do.
- **Debugger keys everywhere**: every keymap binds the debugger. CUA and Sublime Text use VS Code's function keys, where `F11` steps into while a program is paused and switches full screen otherwise.
- **Familiar code chords**: the VS Code keymap keeps VS Code's own, such as `Shift+Alt+O` to organize imports and `Ctrl+Shift+Space` for parameter hints.
- **macOS**: the non-Emacs keymaps use ⌘ wherever the [keybindings reference](/keybindings/) shows Ctrl.

## Make it yours

- **Record any chord**: the keybinding editor records multi-key chords like `C-x C-s` in the active keymap's notation.
- **Rebind, remove or reset** any command, and find a command by name or by typing a chord in any notation.
- **Your keys travel**: shortcuts for macros, external tools and run configurations follow you to another keymap.
- **Only what you change**: your overrides are saved in `settings.json` on top of the active keymap.

A fresh install's Welcome page asks which keys your fingers know, with a button for each keymap.

## Vim mode (alpha)

- **Vim's modes over your keymap**: normal, insert, replace and visual modes, operators with motions and text objects, counts, registers, `.`, macros, marks and the `:` command line. Everything Vim does not take keeps the keymap's chords.
- **Checked against Neovim** on 345 recorded cases, with the editor's own undo, auto-indent, snippets and completion in insert mode.
- **Your vimrc**: `~/.editora/vimrc` takes `set`, the `map` family and a leader, and a mapping can run any Editora command.
- **Built in**: vim-surround, sneak and easymotion, several carets, `j` and `k` in tool windows, and Vim's modes in text areas such as the commit message.

Turn it on in **Settings → Keymaps → Vim** or with **Keymap: Toggle Vim Mode (Alpha)**. It is new and has rough edges; the [Vim mode guide](/docs/vim/) lists what it covers.

See the [Keymaps guide](/docs/keymaps/#the-five-keymaps).
