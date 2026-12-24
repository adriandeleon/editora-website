---
title: "随心选择键位映射"
summary: "可选择 <strong>Emacs</strong>、<strong>CUA</strong>、<strong>Sublime Text</strong>、<strong>VS Code</strong> 或 <strong>IntelliJ IDEA</strong>，在其中任意一种之上叠加 <strong>Vim 模式</strong>，并可在键绑定编辑器中重新绑定任意命令（支持 <kbd>C-x C-s</kbd> 这样的多键组合）。"
description: "五种完整的键位映射（Emacs、CUA、Sublime Text、VS Code、IntelliJ IDEA）可即时切换，任意一种之上都能叠加 Vim 模式，还有支持多键组合的键绑定编辑器。"
alt: "“键位映射: 选择…”选择器，提供 Emacs、CUA、Sublime Text、Visual Studio Code 和 IntelliJ IDEA"
source: "1ceae838cb2b"
---

用你的双手熟悉的按键。Editora 附带五种完整的键位映射：默认的 Emacs，以及 CUA、Sublime Text、VS Code 和 IntelliJ IDEA，每一种都能调用所有命令。

## 选择键位映射

- **即时切换**：在**设置 → 键位映射**中或通过**键位映射: 选择…** 选择，无需重启。
- **不会落下任何功能**：每种键位映射绑定的命令都相同，因此切换改变的只是按键，而不是你能做的事。
- **到处都有调试键**：每种键位映射都绑定了调试器。CUA 和 Sublime Text 使用 VS Code 的功能键，其中 `F11` 在程序暂停时为单步进入，其他时候则切换全屏。
- **熟悉的代码组合键**：VS Code 键位映射保留了 VS Code 自己的组合键，例如用 `Shift+Alt+O` 整理导入，用 `Ctrl+Shift+Space` 显示参数提示。
- **macOS**：非 Emacs 键位映射在[键绑定参考](/keybindings/)中显示 Ctrl 的地方都使用 ⌘。

## 打造你自己的键位

- **录制任意组合键**：键绑定编辑器可以按当前键位映射的写法录制 `C-x C-s` 这样的多键组合。
- **重新绑定、移除或重置**任意命令，可按名称查找命令，也可以输入任意写法的组合键来查找。
- **你的按键随你迁移**：宏、外部工具和运行配置的快捷键在切换到另一种键位映射后依然有效。
- **只保存你更改的部分**：你的覆盖设置保存在 `settings.json` 中，叠加在当前键位映射之上。

全新安装后，欢迎页面会询问你的手指熟悉哪套按键，每种键位映射都有一个对应的按钮。

## Vim 模式（alpha）

- **在你的键位映射之上叠加 Vim 的模式**：普通、插入、替换和可视模式，操作符与移动和文本对象的组合、计数、寄存器、`.`、宏、标记以及 `:` 命令行。Vim 没有占用的按键保留键位映射原有的组合键。
- **对照 Neovim 校验**了 345 个录制的用例，在插入模式下使用编辑器自己的撤销、自动缩进、代码片段和补全。
- **你的 vimrc**：`~/.editora/vimrc` 支持 `set`、`map` 系列命令和 leader 键，映射可以运行任意 Editora 命令。
- **内置**：vim-surround、sneak 和 easymotion、多光标、工具窗口中的 `j` 和 `k`，以及提交信息等文本区域中的 Vim 模式。

可在**设置 → 键位映射 → Vim** 中或通过**键位映射: 切换 Vim 模式（Alpha）** 开启。它是新功能，还有些粗糙之处；[Vim 模式指南](/docs/vim/)列出了它所涵盖的内容。

参见[键位映射指南](/docs/keymaps/#the-five-keymaps)。
