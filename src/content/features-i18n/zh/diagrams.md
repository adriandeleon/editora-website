---
title: "图表即代码"
summary: "通过 <code>dot</code> / <code>plantuml</code> 命令行工具，为 Graphviz DOT（<code>.dot</code>/<code>.gv</code>）和 PlantUML（<code>.puml</code>）文件提供三种模式的预览，并可导出为 SVG / PNG / PDF。"
description: "Graphviz DOT 和 PlantUML 文件拥有由 dot 和 plantuml 渲染的编辑器、拆分和预览视图，并可导出为 SVG、PNG 和 PDF。"
alt: "拆分视图中的 Graphviz DOT 文件，渲染出的图显示在源代码旁边"
source: "1259d8e59451"
---

把架构图和 UML 图以纯文本形式保存在仓库中，编辑时就能在源代码旁看到绘制结果。

- **Graphviz 和 PlantUML**。`.dot`、`.gv` 文件以及 `.puml`、`.plantuml` 文件拥有编辑器、拆分和预览视图，由 `dot` 和 `plantuml` 工具绘制。
- **重绘迅速**。未更改的图表不会重新绘制，缩放只会调整图像大小。
- **导出**：用**图表: 导出（SVG/PNG/PDF）** 将图表导出为 SVG、PNG 或 PDF，也可以打印。
- **打开安全**。PlantUML 在沙箱中运行，因此图表无法引入本地文件或 URL。

找到这些工具之前不会显示任何内容。用你的包管理器安装它们，例如 `brew install graphviz plantuml`；**设置 → 图表**会显示每个工具是否已找到。

**默认开启**。可在**设置 → 图表**中关闭。参见[图表指南](/docs/diagrams/)。
