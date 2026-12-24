---
title: "Mermaid 图表"
summary: "在 Markdown 中以及独立的 <code>.mmd</code> 文件中内联渲染 Mermaid 图表，支持实时检查，并可导出为 SVG / PNG / PDF。"
description: "Mermaid 图表通过 mmdc 在 Markdown 预览和 .mmd 文件中渲染，由 maid 实时检查，并可导出为 SVG、PNG 和 PDF。"
alt: "拆分视图中的 Mermaid 流程图，渲染后的图表显示在源码旁边"
source: "3cfa2b674133"
---

以文本绘制流程图、时序图和各种图表，边写边看到渲染结果，无论是在 Markdown 文档中还是在独立的文件中。

- **在 Markdown 中**，` ```mermaid ` 代码块会在[预览](/features/markdown-preview/)中变成图表，并按预览的浅色或深色主题绘制。
- **在 `.mmd` 文件中**，图表拥有编辑器、拆分和预览三种视图。
- **实时检查**：安装了 `maid` 检查工具后，会在你输入时为错误加下划线，并给出准确的行号和列号。
- **补全**：在代码块内提供 Mermaid 关键字。
- **导出**：用 **Mermaid: 导出图表（SVG/PNG/PDF）** 将图表导出为 SVG、PNG 或 PDF。从 Markdown 导出的 HTML 会包含绘制好的图表。

图表由 `mmdc` 命令绘制，找不到该命令时不会显示任何内容。可通过**设置 → Mermaid** 中的**安装…** 按钮安装它，该页面会显示每个工具是否已找到；检查工具可用 `npm i -g @probelabs/maid` 添加。

**默认开启**。可在**设置 → Mermaid** 中关闭。参见 [Mermaid 指南](/docs/markdown/#mermaid-diagrams)。
