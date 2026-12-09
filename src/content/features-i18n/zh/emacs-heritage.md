---
title: "Emacs 传承"
summary: "Emacs 的编辑<em>模型</em>，而不仅是它的键绑定：kill ring 和 mark ring、寄存器、<code>C-x r</code> 矩形操作、narrowing、query-replace、<kbd>C-u</kbd> 前缀参数以及结构化的 sexp 移动。Emacs 是默认键位映射。"
description: "Editora 中的 Emacs 编辑模型：kill ring、mark ring、寄存器、C-x r 矩形操作、narrowing、query-replace、C-u 前缀参数和 sexp 移动。"
alt: "按“kill”筛选的命令面板，列出了 Emacs 的 kill 命令及其组合键"
source: "36c90b904d2c"
---

很多编辑器都附带一个“Emacs 键位映射”，把少数几个组合键映射到它们自己的命令上。Editora 实现的是底层的模型，因此 Emacs 用户下意识会用到的那些概念都是真正的功能，而不是快捷键别名。下面的每个组合键都属于默认的 Emacs 键位映射；同样的命令也都在命令面板中，并可在其他四种键位映射中绑定。

## Kill 与 yank

kill ring 保存最近 120 次 kill，连续的 kill 会合并为一项，并且 kill ring 与系统剪贴板双向共享。

- **Kill**：`C-k` 删除到行尾，`M-d` 删除单词，`M-backspace` 向后删除单词，`C-S-backspace` 删除整行，`M-z` 删除到指定字符，`C-M-k` 删除 sexp。
- **Yank**：`C-y` 粘贴，`M-y` 在 kill ring 中向前循环。

## Mark、矩形与寄存器

- **Mark**：`C-space` 设置 mark，`C-x C-space` 沿 mark ring 回退，`C-x h` 标记整个缓冲区。mark ring 按缓冲区区分，编辑时 mark 会留在原来的文本上。
- **矩形**：完整的 `C-x r` 系列命令作用于 point 与 mark 之间的列：kill、复制、yank、删除、清除、打开、string-rectangle 和 number-lines，每个操作都是一个撤销步骤。
- **文本寄存器**：`C-x r s` 将区域复制到一个单字符寄存器中，`C-x r i` 将其插入。
- **位置寄存器**：`C-x r space` 保存 point，`C-x r j` 跳回该处，如果文件已关闭则会打开它。位置会随文件的编辑而移动。
- **编辑: 列出寄存器**会显示所有寄存器。寄存器在会话期间有效，每个窗口一套。

## 缩窄、搜索与移动

- **Narrowing**：`C-x n n`、`C-x n d` 和 `C-x n f` 分别缩窄到区域、defun 或折叠区域，`C-x n w` 取消缩窄。搜索、替换和宏只作用于缩窄后的部分；保存时写入整个文件。参见[结构缩窄](/features/structure-narrowing/)。
- **增量搜索**：`C-s` 和 `C-r`，重复按组合键可逐个查看匹配项。
- **Query-replace**：`M-S-5`（即 Emacs 的 `M-%`），正则形式为 `C-M-S-5`，支持常用的 `y`、`n`、`!`、`.` 和 `q` 回答。
- **Occur**：`M-s o` 列出缓冲区中所有匹配的行。
- **Sexp 和 defun**：`C-M-f` 和 `C-M-b` 按 sexp 移动，`C-M-space` 标记一个 sexp，`C-M-a` 和 `C-M-e` 跳到 defun 的开头和结尾。
- **按标签跳转**：`M-g j` 和 `M-g S-l` 通过输入标签跳转到任意可见字符或行，与 avy 的思路相同。

## 重复与录制

- **前缀参数**：`C-u` 重复下一条命令，例如 `C-u 5 C-n`，或用 `C-u 40 -` 输入一行短横线。
- **键盘宏**：`F3` 开始录制，`F4` 停止，`C-x e` 重放，保存的宏会成为一条可绑定的命令。参见[键盘宏](/features/macros/)。
- **M-x** 按名称查找任意命令，并显示其说明和按键；灰色的行会说明该命令为何无法运行。参见[命令驱动的核心](/features/command-driven-core/)。

## 其余的肌肉记忆

- **交换**：`C-t`、`M-t` 和 `C-x C-t`。
- **填充**：`M-q` 将段落填充到填充列，还可选择开启自动填充。
- **大小写**：`M-u`、`M-l` 和 `M-c`。
- **空白与行**：`M-\`、`M-space`、`C-x C-o`、`C-o` 和 `M-S-6`（即 Emacs 的 `M-^`）。
- **注释与缩写**：`M-;` 添加注释，`C-x a g` 定义缩写，`C-x a e` 展开缩写。
- **退出**：`C-g` 可取消任何操作。

## Editora 的不同之处

- **没有 Elisp**。Editora 通过[运行你已安装的工具](/features/doctor/)来回答“它能做 X 吗？”：你的 `git`、你的 `ripgrep`、你的语言服务器。你可以用[插件](/features/plugins/)和命令系统来扩展它，因此它并不能取代一份精心调校的 Emacs 配置。
- **默认易于发现**。每个操作都有标题和说明，设置是一个带复选框的真正窗口，找一个功能不应该需要翻手册。
- **是默认，而非必须**。另外还附带四种完整的[键位映射](/features/keymaps/)，任何命令都可以重新绑定。
- **现代化的窗口**。标签页、工具窗口、项目树、拖放和好用的鼠标取代了 Emacs 的缓冲区和窗口模型。

## 移植的局限

- `C-u` 只是重复，而不是传递真正的数字参数，因此负数参数不会反转移动方向。
- 矩形按字符列计数，因此一个制表符算作一列。
- 不支持数字寄存器、矩形寄存器和窗口配置寄存器、全局跨缓冲区的 mark ring 以及 dabbrev；`M-/` 会改为打开补全。

浏览[命令列表](/commands/)或[键绑定](/keybindings/)。参见 [Emacs 编辑模型指南](/docs/editing/#the-emacs-editing-model)。
