---
title: "文件模板"
summary: "从模板新建文件：单文件和多文件脚手架，自动为你填入作者、日期、文件名和包名，内置 37 个模板，也可以添加你自己的。"
description: "从模板新建文件：内置 37 个单文件和多文件模板，会询问所需的变量，你也可以添加自己的模板。"
alt: "“从模板新建文件”选择器，列出了 Java、HTML、Markdown、Python 和 shell 模板"
source: "0c04bb1b1332"
---

从模板开始新建文件，而不是从空白页面或上一个文件的副本开始。**模板: 从模板新建文件…**（Emacs 键位映射中为 `C-c C-n`，也可以点击工具栏按钮）只询问它无法自动填写的内容，而且每个字段一开始都已填好，因此直接点**创建**就能得到一个可用的文件。

## 内置内容

Editora 内置 37 个模板：

- **代码**：Java 类、JUnit 5 测试、Python、Node.js、shell 和 Zsh 脚本、HTML 页面，以及 Maven `pom.xml`。
- **XML**：schema、XSLT 样式表，以及绑定到 schema、从一开始就能通过验证的 XML 文件。
- **Editora 可以预览或运行的文件**：Markdown、Typst、Mermaid、Markwhen，以及带环境文件的 HTTP 请求。
- **写作**：README、变更日志、决策记录、博客文章和会议记录。
- **项目文件**：MIT 和 Apache 2.0 许可证、`.gitignore`、`.editorconfig`、GitHub issue 和 PR 模板，以及 Java Dockerfile。
- **完整项目**：多文件模板可以创建一个项目；参见[创建项目](/features/starting-a-project/)。

## 如何填写

- **变量**，例如作者、日期、文件名和包名，会自动为你填好，光标会落在模板指定的位置。
- **不会覆盖任何内容**：写入之前，模板会列出所有已存在的文件。
- **适应项目**：文件遵循项目的 `.editorconfig`，以 `#!` 开头的脚本会被设为可执行。

## 你自己的模板

在 `~/.editora/templates/` 下添加模板，或使用**模板: 编辑用户模板…** 复制一个内置模板并加以修改。

参见[文件模板指南](/docs/snippets-templates/#file-templates)。
