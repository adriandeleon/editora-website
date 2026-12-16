---
title: "构建工具"
summary: "Maven、Gradle、npm、Cargo、Go、sbt、Mill、Scala CLI、Clojure CLI、Leiningen 和 Babashka 都有各自的任务工具窗口和流式控制台。"
description: "为 Maven、Gradle、npm、Cargo、Go、sbt、Mill、Scala CLI、Clojure CLI、Leiningen 和 Babashka 提供任务窗口和流式控制台。"
alt: "pom.xml 旁的 Maven 工具窗口，列出了生命周期阶段和配置文件"
source: "a9bea32cb289"
---

无需记住项目的命令就能运行构建。Editora 找到的每个构建工具都有一个**任务工具窗口**：一棵列出其目标、脚本或任务的树，双击或按 Enter 即可运行其中一项，输出会流式显示在该工具的控制台中。一旦找到该工具的标记文件，窗口栏上就会出现它的按钮，列表即时加载，无需联网。

迷你工具栏上有**运行**、**重新加载**、**停止**和**自定义运行…**，每个工具的操作也以可搜索弹窗的形式出现在命令面板中，例如 **Maven: 显示操作**。

## 每个工具列出的内容

- **Maven**（`pom.xml`）：生命周期阶段、以复选框呈现的 pom 配置文件，以及每个插件的目标。优先使用 `./mvnw`。
- **Gradle**（`build.gradle`、`build.gradle.kts`）：常用任务，以及**加载所有任务…**。优先使用 `./gradlew`。
- **npm**（`package.json`，即**包脚本**窗口）：所有脚本，以及 `install` 和 `ci`，使用项目自身的 npm、pnpm、yarn 或 bun 运行。
- **Cargo**（`Cargo.toml`）：标准子命令、每个 `[[bin]]` 和 `[[example]]`，以及一个 `--release` 开关。
- **Go**（`go.mod`）：作用于整个模块的标准子命令。
- **sbt**（`build.sbt`）：常用任务，以及包含各子项目任务的**加载所有任务…**。
- **Mill**（`build.mill`、`build.sc`）：每个模块的编译和测试，以及**加载所有任务…**。优先使用 `./mill`。
- **Scala CLI**（`project.scala`）：作用于项目文件夹的各项命令。
- **Clojure CLI**（`deps.edn`）：可运行内容的别名，例如 `-M:test` 或 `-X:build`，以及依赖树和类路径。
- **Leiningen**（`project.clj`）：常用的 `lein` 任务，例如 `run`、`test` 和 `uberjar`。
- **Babashka**（`bb.edn`）：每个任务一项。

缺少包管理器时会说明如何获取；npm 脚本运行失败且没有 `node_modules` 时，会建议先安装。

## 项目的 JDK、Maven 和 Gradle

Java 项目会使用其指定的版本进行构建、运行、调试和分析，因此团队中的每个人用的都是同样的版本。Editora 从项目设置或 [jkit](https://jkit-project.dev/) 读取的文件中获取这些版本：`jkit.toml`、`.sdkmanrc`、`.tool-versions` 和 `.java-version`。

**工具 ▸ Java 工具链**用于设置项目的 JDK、Maven、Gradle、sbt 和 GraalVM。安装了 jkit 后，还可以安装、同步、升级和移除它们。

**默认开启**。可在**设置 → 构建工具**中关闭任意工具。参见[构建工具指南](/docs/build-tools/)。
