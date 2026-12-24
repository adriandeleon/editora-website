// Chinese strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Editora 标志",
    title: "IDE 的能力，文本编辑器的速度",
    tagline:
      "一款键盘驱动的编辑器，每个操作都是一条命令，只需一次按键或一次命令面板模糊搜索即可执行。选择你的键位映射（Emacs、VS&nbsp;Code、Sublime、IntelliJ、CUA），或自己绑定按键。快速而安静：无需账号，没有遥测。",
    download: "下载",
    seeIt: "看看编辑器",
    free: '免费开源，支持 macOS、Windows 和 Linux。<a href="#download">其他平台和软件包</a>',
    mediaCaption: "命令面板动画演示。每个操作都可以搜索，也都可以重新绑定。",
  },
  badges: {
    license: "MIT 许可证",
    github: "在 GitHub 上开源",
    ci: "构建",
    ciPassing: "构建通过",
    ciFailure: "构建失败",
    ciOther: "构建 {status}",
  },
  seeIt: {
    heading: "编辑器一览",
    lead: "这是真实的编辑器，而不是效果图：代码、项目地图、Git、HTTP 客户端等等。点击图片可查看原尺寸。",
  },
  why: {
    heading: "为什么选择 Editora",
    lead: "一款键盘优先的编辑器，献给习惯双手不离键盘的人。免费、开源，在 macOS、Windows 和 Linux 上体验一致。",
    pillars: {
      keyboard: {
        title: "键盘优先",
        body: "每个操作都是一条可以绑定或模糊搜索的命令。共有五套可重新绑定的键位映射：Emacs、VS&nbsp;Code、Sublime、IntelliJ 和 CUA。内置宏、多光标和前缀参数。",
      },
      ide: {
        title: "完整的 IDE，毫不臃肿",
        body: "{count} 个语言服务器和单步调试（各自在相应工具安装后启动）、git &amp; GitHub、运行与测试，全部集中在一个应用里，即使打开超大文件也能保持流畅响应。无需账号或订阅，不发送任何遥测数据。",
      },
      previews: {
        title: "什么都能预览",
        body: "Markdown、Mermaid、CSV 表格、图表、PDF 等（共 15 种以上格式）在源码旁实时渲染，无需外部浏览器。",
      },
    },
    modes: {
      heading: "一个编辑器，四种运行方式",
      lead: "Editora 随任务伸缩，而不是让你挑选工具。同一个应用可以从一张用于写作的白纸变成完整的 IDE，再变回来，全程无需重新打开任何东西。",
    },
    cta: {
      button: "下载 Editora",
      text: '免费开源，支持 macOS、Windows 和 Linux。<a href="/compare">看看它与其他编辑器的对比</a>。',
    },
    tools: {
      heading: "使用你已有的工具",
      lead: "Editora 不会捆绑自己的一套工具链，而是调用你机器上已有的命令行工具，因此用的是你的版本和你的配置。Git、Mermaid、图表工具、Typst、语言服务器和调试器在找到对应工具之前都不会出现。",
    },
  },
  latest: {
    heading: "最新动态",
    all: "全部新闻",
    beta: "Beta",
  },
  whatsNew: {
    heading: "新增功能",
    lead: '最近的几项更改。查看<a href="/whats-new">所有已发布的内容</a>。',
    separator: "：",
    more: "显示更多 &rarr;",
    items: {
      "ade-window": {
        title: "ADE（Alpha）",
        detail:
          "围绕智能体会话构建的第二种窗口：可同时运行多个会话，每个都在自己的 Git 工作树中，计划、差异、终端和测试就在对话记录旁边。",
      },
      "ade-control": {
        title: "可以检查和撤销的智能体工作",
        detail:
          "每个轮次都会说明智能体是否检查过自己的更改，第二个智能体可以审查这些更改，回退也能恢复由 shell 命令更改的文件。",
      },
      "agents-refactor-debug": {
        title: "智能体可以重构和调试",
        detail:
          "通过 MCP 服务器，智能体可以借助语言服务器重命名、修复和格式化代码，并在调试器下运行失败的测试。",
      },
      "activity": {
        title: "活动",
        detail:
          "一个标签页显示 Editora 及其启动的每个程序占用多少 CPU 和内存，并可停止或重新启动它们。",
      },
      "ru-zh-hi": {
        title: "俄语、中文和印地语",
        detail:
          "界面现在支持十一种语言。新的翻译由机器生成，有待母语者审阅。",
      },
      "java-memory": {
        title: "更轻量的 Java 项目",
        detail:
          "Java 项目共用一个库索引，因此每增加一个项目或工作树只占用约 18 MB，而不是 153 MB。",
      },
    },
  },
  features: {
    heading: "功能",
    all: "全部 {count} 项功能 &rarr;",
    lead: '一些亮点。<a href="/features">功能页面</a>列出了全部功能，并按你要做的事情分组。',
    areas: "功能领域",
  },
  languages: {
    heading: "适配你的技术栈",
    lead: "为数十种语言提供语法高亮，并通过 {count} 个语言服务器提供补全、转到定义和诊断。实时预览覆盖你最常阅读的格式。",
  },
  keymaps: {
    heading: "你的键位映射，你的按键",
    lead: "沿用你已有的肌肉记忆。选择一套键位映射，所有快捷键随之改变，也可以把任何命令重新绑定到你喜欢的按键。",
  },
  themes: {
    heading: "打造你自己的风格",
    lead: "自带 25 种以上的编辑器主题（还可以添加你自己的）。在这里试几个，整个网站都会随之变色。",
  },
  performance: {
    heading: "为速度而生",
    lead: "Editora 让 UI 线程保持空闲。工作以增量方式在 UI 线程之外进行，而且只处理可见的部分。",
    stats: [
      {
        stat: "不占用 UI 线程",
        body: "词法分析、解析和搜索都在后台运行，因此你打字时编辑器永远不会卡住。",
      },
      {
        stat: "大文件依然流畅",
        body: "达到 200,000 行或 16 MB 以上时会关闭高亮和缩略图；50 MB 以上的文件以只读方式打开并限制加载量，因此几 GB 的日志也不会耗尽内存。",
      },
      {
        stat: "处处增量",
        body: "编辑后只从更改的那一行开始重新进行词法分析；叠加层和装订线只重绘可见的行，并合并为每帧一次。",
      },
      {
        stat: "内存有上限",
        body: "撤销历史和加载量都有上限，即使打开超大文件，内存占用也可预期。",
      },
    ],
  },
  download: {
    heading: "下载",
    lead: "每个版本都附有 macOS、Windows 和 Linux 的原生安装程序，以及适用于 Windows 和 Linux 的可运行 jar（需要 JDK&nbsp;25）。",
    platforms: {
      macos: "DMG 安装程序（x64 / arm64），Apple 芯片上也可使用 Homebrew",
      windows: "MSI 安装程序（x64）",
      linux: "DEB / RPM / AppImage / tar.gz（x64）、tar.gz（arm64），Debian 和 Ubuntu 上也可使用 apt",
    },
    button: "下载",
    buttonFor: "下载 {os} 版",
    buttonForVersion: "下载 {os} 版（{version}）",
    toggle: "显示所有平台的下载",
    assets: {
      macosArm: "macOS（Apple 芯片）",
      macosIntel: "macOS（Intel）",
      windowsArm: "Windows（ARM64）",
      windowsX64: "Windows（x64）",
      linuxArm: "Linux（ARM64）",
      linuxX64: "Linux（x64）",
    },
    allReleases: "所有版本",
    sub: "原生安装程序（自带 Java 运行时，无需另外安装任何东西），或在 JDK&nbsp;25 上通过 <code>java -jar</code> 运行的 jar。",
    packages:
      '在搭载 Apple 芯片的 Mac 上，也可以用 Homebrew 安装：<code>brew install --cask adriandeleon/tap/editora</code>。在 Debian 和 Ubuntu 上，添加 <a href="https://vitrina-project.dev">Vitrina</a> apt 仓库，然后运行 <code>sudo apt install editora</code>；两种方式都会让 Editora 自动保持最新。',
    installSteps:
      '<a href="{docs}">各个软件包的安装步骤</a>：该选哪个文件、tarball 和 AppImage、如何添加 apt 仓库，以及如何确认它能运行。',
    signing:
      'macOS 应用已由 Apple 签名和公证，Linux 软件包和 jar（.deb、.rpm、AppImage、tar.gz、.jar）附有 OpenPGP 签名。每个文件都列在 <code>checksums_sha256.txt</code> 中，并带有构建来源证明（<a href="{docs}">校验下载文件</a>）。Windows 安装程序未签名：如果出现 SmartScreen，请选择<em>更多信息 → 仍要运行</em>。',
  },
  quickstart: {
    heading: "从源码构建和运行",
    lead: "需要 JDK&nbsp;25 及以上版本。已附带 Maven wrapper，因此无需在本地安装 Maven。",
    terminal: "终端",
    builtNote:
      "在 AI 编程工具的帮助下公开开发。每项更改都以经过审查和测试的提交形式合入 GitHub。",
  },
} satisfies Translation<"home">;
