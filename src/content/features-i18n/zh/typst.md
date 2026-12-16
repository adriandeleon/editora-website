---
title: "Typst"
summary: "为 <code>.typ</code> 文件提供三种模式的预览（由 Typst CLI 渲染）、tinymist 语言服务器、类似 Markdown 的编辑体验，并可导出为 PDF / PNG / SVG。"
description: "由 Typst CLI 渲染的 .typ 文件多页预览、tinymist 语言服务器、列表和格式辅助，并可导出为 PDF、PNG 或 SVG。"
alt: "拆分视图中的 Typst 文档，排版后的页面、标题和数学公式显示在源码旁边"
source: "06c24a1f8fd7"
---

编写 Typst 文档时，排版后的页面就在源码旁边，还能享受 Markdown 般的编辑便利。输入时预览会保留上一次成功的渲染结果，因此不会闪烁；编译错误以小横幅显示在页面上方，页面仍然可见。

- **查看每一页**。`.typ` 文件拥有编辑器、拆分和预览视图，由 `typst` CLI 渲染为一叠页面。
- **像 Markdown 一样编辑**。按 Enter 会延续列表，选中文本会弹出格式栏，提供粗体、强调、原始文本、链接、项目符号和标题，右键菜单中也有这些选项。
- **插入常用块**：表格、图片和目录，另有用于插图等内容的内置代码片段。
- **按章节导航**。标题决定大纲和折叠，`#let` 和 `#show` 绑定会显示在结构窗口中其所在章节之下。
- **代码智能**来自 tinymist 语言服务器，Editora 可以为你安装它。
- **导出**：用 **Typst: 导出（PDF/PNG/SVG）** 导出为 PDF、PNG 或 SVG，或打印页面。

找到 `typst` 之前不会显示任何内容。可通过包管理器安装，例如 `brew install typst` 或 `cargo install typst-cli`，也可以使用**设置 → Typst** 中的**安装…** 按钮。

**默认开启**。可在**设置 → Typst** 中关闭。参见 [Typst 指南](/docs/typst/)。
