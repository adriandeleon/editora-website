---
title: "EditorConfig"
summary: "遵循项目的 <code>.editorconfig</code>：缩进样式/大小、制表符宽度、换行符、字符集、最大行长度，以及保存时去除行尾空白/添加末尾换行。默认开启。"
description: "Editora 遵循项目的 .editorconfig：缩进样式和大小、制表符宽度、换行符、字符集、最大行长度、去除行尾空白和末尾换行。"
alt: "一个 .editorconfig 文件，包含适用于所有文件以及 Java、XML、JSON 和 YAML 的节"
source: "aa02d7709c80"
---

Editora 会读取项目的 `.editorconfig`，让你的文件自动遵循项目的约定。打开文件时，它会沿目录树向上查找，直到遇到含 `root = true` 的文件，以解析出最近的配置，距离最近的目录优先。

它支持常用的键：

- **`indent_style`** / **`indent_size`** / **`tab_width`**：Tab 和 Enter 会遵循它们，基于模板新建的文件也一样。
- **`end_of_line`** 和 **`charset`**（utf-8、utf-8-bom、latin1、utf-16le/be），读取和保存时都会保持一致。你自己为文件选择的编码（[使用编码重新打开或保存](/features/file-encodings/)）优先。
- **`max_line_length`**，用于设置第一条[标尺](/features/rulers-indent-guides/)（`off` 会隐藏所有标尺）。
- 保存时生效的 **`trim_trailing_whitespace`** 和 **`insert_final_newline`**。

Shell 脚本始终使用 LF 换行符且不带字节顺序标记：`end_of_line = crlf` 和 `charset = utf-8-bom` 不会应用于它们，因为 bash 无法运行这样的脚本。

没有 `.editorconfig` 时，全局的**缩进样式**首选项（检测 / 空格 / 制表符）仍然适用。**视图: 切换 EditorConfig 支持**可从命令面板开启或关闭 EditorConfig。

**默认开启**。可在**设置 → 编辑器**中关闭。参见 [EditorConfig 指南](/docs/editorconfig/#supported-keys)。
