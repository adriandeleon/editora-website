---
title: "运行文件和主类"
summary: "从边栏的 ▶ 运行你正在查看的文件：脚本、程序或项目的 <code>main</code> 类，支持 Editora 所支持的大多数语言。输出、输入和可点击的堆栈跟踪都在运行控制台中。"
description: "通过边栏按钮运行 Java、Python、Node.js、shell、Kotlin、Ruby、PHP、Go、Rust 等文件，支持输入和可点击的堆栈跟踪。"
alt: "带有边栏 ▶ 的 Python 脚本，下方的运行窗口中是其输出"
source: "676aadc310cb"
---

---
---
边栏中的绿色 ▶ 会运行你正在查看的文件，无需任何预先设置。它会选用项目要求的运行时，例如项目的 `.venv`、`.nvmrc` 或 JDK，并且在关闭语言服务时也能工作。

## ▶ 能运行什么

- **脚本**：Python、Node.js 和 TypeScript、shell、Ruby、PHP、Deno、Elixir 和 PowerShell。
- **JVM 文件**：单文件或紧凑的 Java 程序、Groovy、Kotlin、Scala 和 Clojure，有自己构建的就通过其构建运行。
- **编译型程序**：C、C++、Go、Rust 和 Dart，按调试时的方式构建后运行。
- **测试**：测试文件在其自己的运行器下运行，例如 pytest、Jest、Vitest、RSpec、PHPUnit 或 GoogleTest，每个测试都会列在测试结果中。
- **Web 应用**：Django、Flask、FastAPI、Rails、PHP 和 Electron 会启动其服务器。

[语言](/docs/languages/)下各语言的页面会准确说明其 ▶ 运行什么。

**文件: 运行**在 Emacs 键位映射中为 `C-c r`，在 VS Code 键位映射中为 `Ctrl+Shift+B`（macOS 上为 `Cmd+Shift+B`）。**运行: 重新运行上一次**会用相同的参数再次运行上一个文件。

## 项目的主类

在 Maven 或 Gradle 项目中，每个 `public static void main` 旁边都有一个 ▶，**运行: 运行主类…** 可从中任选一个。类路径来自 Java 语言服务器；服务器未设置时则来自构建工具。

## 运行控制台

- **输入**：控制台接受 `stdin`，因此读取输入的程序可以正常工作，**运行: 结束程序输入**会结束输入。
- **可点击的堆栈跟踪**：Java、Python 和 Node.js 的栈帧、shell 错误以及 pytest 位置都会在相应行打开文件。
- **颜色和进度条**按程序的输出显示。
- **程序参数**按文件在多次运行之间保留。
- **程序所用的运行时**会显示在控制台旁，例如 *Python 3.13.5*，从实际运行的程序读取。
- **停止**会在 macOS 和 Linux 上给 Python 程序运行其 `finally` 块的机会。

## 跟踪、远程和保存的运行

- **运行: 带跟踪运行**会用 `bash -x` 运行 shell 脚本，每条被跟踪的行都链接到其源码。
- [远程文件夹](/features/remote-sftp/)中的文件会在其主机上运行，输出、输入和停止都相同。
- 对于需要多次运行的内容，可保存为[运行配置](/features/run-configurations/)。

参见[运行程序指南](/docs/run-debug/#running-files)。
