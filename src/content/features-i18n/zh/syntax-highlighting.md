---
title: "语法高亮"
summary: "数十种语言的 TextMate 语法，从 Java、Python、Rust 和 Go 到 Astro、SQL 和 Markdown，支持括号配对着色，并可根据 shebang 检测语言。"
description: "为数十种语言提供准确的高亮，且绝不拖慢输入；可根据 shebang 或 modeline 识别语言，并支持括号配对着色。"
alt: "Editora Light 主题下的 Java 类，关键字、类型、字符串和注释各有颜色"
source: "b256002271b7"
---

准确的颜色让代码读得更快，错误也更容易发现。Editora 使用 TextMate 语法（VS Code 和 Sublime Text 所用的格式）为数十种语言提供高亮，并在每次按键时同步更新高亮，而不会拖慢你的输入。

## 每个文件都用对的语言

- **数十种语言**：Java、Python、Rust、Go、C 和 C++、C#、Kotlin、Ruby、PHP、TypeScript、Elixir、Dart、SQL、Markdown 等等，以及 YAML、TOML、INI 和 Dockerfile 等配置格式。
- **混合文件**的每个部分都按各自的语言高亮：Astro 的 frontmatter、HTML 和 CSS 使用官方 Astro 语法。
- **文件名看不出语言的文件**会根据 shebang（如 `#!/usr/bin/env bash`）或 vim、Emacs 的 modeline 确定语言。
- **状态栏的语言选择器**可手动设置语言，语言服务器、运行和标签页图标都会随之更新。
- **常见的文件名**即使没有扩展名也会以正确的语言打开，例如 `.bashrc`、`.envrc`、`requirements.txt` 和 Bazel 的 `BUILD` 文件。

## 准确且快速

- **有状态**：语法状态逐行传递，因此块注释、heredoc 和多行字符串都能正确着色。
- **增量**：编辑后只从修改的行开始在后台重新分词，因此大文件也能保持响应流畅。
- **随主题变化**：词法单元的颜色跟随你选择的编辑器主题。

## 括号配对着色

每对 `()`、`[]` 和 `{}` 都按嵌套深度着色，因此不用数就能看出“我在第几层”。匹配括号高亮回答“*这个*括号在哪里闭合”，两者可以同时作用于同一个字符。字符串和注释中的括号会被跳过，因此字符串中多出来的 `{` 不会打乱其后所有括号的颜色。

**默认开启**。可在**设置 → 编辑器**中关闭括号配对着色。参见[语言指南](/docs/languages/#syntax-highlighting)。
