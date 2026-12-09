// Chinese strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "版本控制、追溯、差异",
    gh: "拉取请求、议题、CI 运行",
    ripgrep: "更快的“在文件中查找”",
    languageServers: "{count} 个语言服务器",
    languageServersNote: "补全、诊断",
    debugAdapters: "调试适配器",
    debugAdaptersNote: "Java、Python、JS/TS、Go、Rust、C/C++、C# 等",
    mmdc: "Mermaid 图表",
    diagrams: "Graphviz 和 PlantUML",
    typst: "Typst 文档",
    builds: "构建、测试、任务",
  },
  reasons: {
    versions: {
      title: "你的版本，你的配置",
      body: "你已经配置好的 git、项目固定的语言服务器、仓库自带的构建包装脚本。没有第二份副本悄悄过时。",
    },
    inTheWay: {
      title: "用不了的东西不会碍事",
      body: "Git、Mermaid、图表工具和 Typst 在检测到对应工具之前都保持隐藏，因此界面只显示在你的机器上能用的功能。语言服务器和调试器在安装后启动，缺少的会有横幅提示安装。",
    },
    smaller: {
      title: "更小的应用",
      body: "没有捆绑的工具链来撑大下载包或变得过时，也没有额外需要信任的东西。用的都是你已经安装的工具。",
    },
  },
  doctor: {
    heading: "诊断",
    health:
      "由于这些工具都在应用之外，Editora 提供了一个健康检查界面，准确显示它找到了什么。每项集成都列出其版本和解析后的路径，对配置不完整的项给出警告（例如未登录的 <code>gh</code>，或版本太旧无法运行文件的 JDK），缺失的项则显示为红色行。",
    install:
      "Editora 知道如何获取的缺失工具旁边会直接出现<strong>安装…</strong>按钮，整个界面会实时重新检查，无需重启。",
    run: '从命令面板运行：{command} &middot; <a href="/features/doctor">进一步了解诊断</a>',
    alt: "Editora 的诊断界面，位于“构建工具”部分：已找到 Maven、npm、Cargo、Go、Clojure CLI、Leiningen 和 jkit，另有五个未安装",
  },
} satisfies Translation<"toolbelt">;
