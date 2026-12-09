---
title: "完整 IDE"
summary: "默认布局：菜单栏、工具栏、标签页、工具窗口、装订线、缩略图和状态栏，所有功能均可使用。"
description: "Editora 的默认布局：菜单栏、工具栏、标签页、工具窗口、装订线、缩略图和状态栏，所有功能均可使用。"
alt: "完整 IDE：一个 Java 文件，右侧是项目树，下方是 Git 日志窗口，其提交图最上方是 master 上的 v0.29.0"
source: "ed9313d292e7"
---

完整 IDE 是 Editora 启动时的布局。没有任何隐藏：菜单栏、工具栏、标签栏、文件导航路径、装订线、缩略图和状态栏都显示在屏幕上，项目、Git 日志、TODO 和输出等工具窗口停靠在编辑器周围。

有些功能在你打开文件夹后即可使用，有些则要等相应的工具就绪，或等你信任该文件夹：

- **一开始就可用**：[构建工具](/features/build-tools/)、[预览](/features/previews/)、[项目](/features/projects/)和[本地历史](/features/local-file-history/)。
- **安装相应工具后**：[Git](/features/git/) 和 [GitHub](/features/github/)（使用 `git` 和 `gh`）、[语言服务器](/features/lsp/)和[调试](/features/debugging/)。缺少语言服务器的文件会提供安装，而需要运行项目构建的服务器会等到你信任该文件夹后才启动。

界面的每个部分都可以在**视图**菜单或**设置 → 界面**中单独显示或隐藏。如需改变整个窗口，可以使用运行编辑器的另外三种方式之一：[禅模式](/features/zen-mode/)和[专家模式](/features/expert-mode/)会隐藏部分界面，所有功能照常运行；[简易界面模式](/features/simple-ui-mode/)隐藏得更多，还会关闭较重的功能。

参见[窗口外观指南](/docs/workspace-layout/#window-chrome)。
