---
title: "创建项目"
summary: "无需终端即可创建项目：从原型创建 Maven 项目，从模板创建完整项目，初始化 Git 仓库，以及创建约六十种文件类型中的任意一种，并自动写好正确的包名。"
description: "从原型创建 Maven 项目或从模板创建项目，对文件夹执行 git init，并添加约六十种文件类型中的任意一种，自动写好正确的包名。"
alt: "从模板新建项目选择器，列出了七个内置模板，从 HTML Page + CSS 和 Python Project 到 GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora 不仅能打开项目，也能创建项目，因此一个新想法无需打开终端，就能从零变成一个可以运行的项目。

## 新建 Maven 项目

**Maven: 新建 Maven 项目…** 位于文件菜单和文件夹的**新建 ▸** 子菜单中，它会从原型构建项目，并在独立窗口中打开。

- **选择原型**：从编辑器自带的八个原型中选择，它们都基于当前 JDK 构建；或使用**加载完整目录…** 获取 Maven Central 上的任意原型。
- **开箱即可运行**：会预先创建主类的运行配置并打开该类，因此第一次按下[运行](/features/run-files/)就能工作。
- **高级**选项可从你已安装的 JDK 中设置 Java 版本，并可将生成的 pom 中的依赖项和插件更新到最新版本。
- **在另一个项目的文件夹中**也可以：那里的普通 jar 项目保持不变，聚合 pom 则会把新项目添加为模块。

## 从模板新建项目

**项目: 从模板新建项目…** 会把多文件[模板](/features/file-templates/)写入新文件夹，并将其作为项目打开，定位到模板的主文件。

- **Python Project** 提供 `src` 布局、一个测试、一个构建文件，以及一份讲解虚拟环境和 `pip install -e .` 的 README。
- **Node.js TypeScript Project** 提供 `package.json`、`tsconfig.json`、一个测试和一份 README。
- **你自己的**多文件模板也会出现在同一个选择器中。

## Git: 初始化仓库

**Git: 初始化仓库…** 会将文件夹纳入版本控制，默认为项目根目录，[Git](/features/git/) 状态栏、提交窗口和更改标记会立即出现。位于另一个仓库内部的仓库会被拒绝，因为那几乎总是一个错误。

## 在任意文件夹中新建文件

文件夹的**新建 ▸** 子菜单提供约六十种文件类型，按类别分组，从 Java、Web 到数据、文档和构建文件。

- **正确的包名**：在 `src/main/java/demo` 中使用**新建 ▸ Java ▸ 类**会写入 `package demo;`，输入 `text.Slug` 则会创建子包。
- **你想要的类型**：在“文本文件”下输入 `notes.json` 会得到 JSON 文件，而不是 `notes.json.txt`。
- **安全**：绝不会覆盖已有文件。

参见 [Maven 指南](/docs/maven/#new-maven-project)。
