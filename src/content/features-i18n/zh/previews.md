---
title: "智能文件预览"
summary: "打开数据或配置文件即可一目了然：JSON、YAML、TOML 和 XML 显示为树，Maven pom 显示为摘要，OpenAPI 显示为 API 文档，Markwhen 显示为时间线，crontab、systemd 和 Dockerfile 则用通俗的语言解释。"
description: "可读的预览：JSON、YAML、TOML 和 XML 树，Maven pom，OpenAPI 文档，Markwhen 时间线，并用通俗语言解释 crontab、systemd 和 Dockerfile。"
alt: "拆分视图中的 YAML 配置文件：左侧是源码，右侧是其数据树，显示 name、version、features 和 authors 键及其带类型的值"
source: "1fcf5bd519ea"
---

原始数据和配置文件很难阅读。Editora 为每种文件提供一个预览，展示文件的含义，并使用与 Markdown 相同的编辑器、拆分和预览视图。

## 数据和规范

- **数据树**：适用于 JSON、YAML 和 TOML，可折叠并按类型着色；XML 则显示为元素树。
- **Maven pom 摘要**：以对齐的列显示坐标、依赖项、插件、属性和配置文件，取代通用的 XML 树。**Maven: 切换 POM 摘要/XML 视图**可切换回来。
- **API 文档**：适用于 OpenAPI 3 或 Swagger 2 文件，显示端点、方法徽章、参数、响应和模式，并可切换回树视图。
- **Markwhen 时间线**：适用于 `.mw` 和 `.markwhen` 文件，带月历视图和 JSON 导出。

## 用通俗语言解释配置文件

- **crontab**：`30 2 * * 1-5` 读作“在 02:30，周一至周五”，并列出接下来的运行时间。
- **systemd 单元**，以及 `OnCalendar=` 定时器接下来的触发时间。
- **SSH 配置**，每个主机一份连接摘要，以及 **fstab** 挂载项。
- **Dockerfile**，每个构建阶段一份摘要；以及 **GitHub Actions** 工作流，包括其触发器和作业。
- **标记格式错误的行**，因此预览也能发现错误。

## 查看器

- **PDF 文件**在只读页面查看器中打开。
- **SVG 文件**仍可编辑，并获得实时渲染的预览。
- **二进制文件**以十六进制转储形式打开。

**默认开启**。可在**设置 → 编辑器 → 文件预览**中逐个关闭数据、pom、SVG 和配置文件预览。参见[预览指南](/docs/previews/)。
