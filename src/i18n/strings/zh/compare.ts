// Chinese strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Editora 与其他编辑器对比 — Editora",
  description:
    "Editora 与 VS Code、IntelliJ IDEA 和 Emacs 的对比，包括我们自己测得的启动时间及其测量方法。",
  heading: "Editora 与其他编辑器对比",
  lead: "Editora 并不想取代每个人手中的每一款编辑器。本页说明它在哪些方面与众不同、哪些方面并无二致，以及我们测量了什么。",

  startup: {
    heading: "启动时间实测",
    intro:
      "这些数据于 {month}在 Editora&nbsp;{version} 上测得。{rerun}两张表格都是在下面这台机器上多次计时运行的中位数，每次运行之间都会完全退出每个编辑器，并以相同方式启动。计时从启动开始，到该编辑器拥有的某个窗口标题中出现文件名或项目名时停止。",
    rerun: "尚未在 Editora&nbsp;{version} 上重新测量。",
    others:
      "Sublime Text 和 Zed 也是快速的编辑器，但它们不在本次基准测试之列，因此这些数据与它们无关。",
    machine: {
      Model: "型号",
      Chip: "芯片",
      Memory: "内存",
      Storage: "存储",
      OS: "操作系统",
      Displays: "显示器",
      Power: "电源",
    },
    oneMachine:
      "只用一台机器正是关键所在——这里的每个数据都可以与这里的其他数据相比，但不能与其他任何数据相比。换一台 Mac、换一个 macOS 版本、使用电池供电的笔记本或连接外接显示器，得到的数字都会不同。",
    replaced:
      "它们取代了 2026&nbsp;年 7&nbsp;月用粗糙得多的测试工具测得的一组数据，两组数据不可相比。",
  },

  table: {
    editor: "编辑器",
    median: "中位数",
    range: "范围",
    span: "{lo} 至 {hi}",
    seconds: "{n} 秒",
  },

  file: {
    heading: "打开单个文件",
    note: "每个编辑器运行五次，在不加载项目的情况下打开一个 710 行的 Markdown 文件。Editora 比 VS Code 快 {lead}&nbsp;ms，且两者的波动范围没有重叠，因此这个先后顺序是真实的——但差距只有十六分之一秒，没人能感觉到。这里没有反映的是文件文本何时出现：根据 Editora 自身的测量，在这个测试文件上，其窗口出现于 {window}&nbsp;ms，第一帧绘制于 {paint}&nbsp;ms；VS Code 和 IntelliJ 也各有一段这样的间隔，只是我们无法从外部观察到。",
  },

  project: {
    heading: "打开项目文件夹",
    note: "每个编辑器运行三次，打开一个 117&nbsp;MB、包含 3,680 个文件的源码仓库（Editora 自身仓库的干净克隆）。IntelliJ 的数据是六个数据中最粗略的：它三次运行分别为 {hi}、{median} 和 {lo}，波动幅度远大于中位数所能体现的精度。被舍弃的预热运行更能说明问题——{warmupEditor} 的预热运行耗时 {warmup}，而之后稳定在 {settled}，因此冷启动后首次打开项目，与这里的任何一项都是不同的测量。",
  },

  method: {
    heading: "测量方法",
    watcher:
      "先退出每个编辑器，让机器稳定下来，然后以文件或文件夹作为参数启动该应用的可执行文件。一个监视程序每 5&nbsp;ms 轮询一次窗口服务器，直到该编辑器拥有一个标题中包含文件名或项目名的屏幕窗口，并记录下这一时刻。计时运行之前会先进行一次被舍弃的预热运行，因此每个编辑器都是在页面缓存已预热的情况下测量的。",
    anyWindow:
      "等待<em>任意</em>窗口出现会更简单，但会得出错误的结果。IntelliJ 会先显示一个启动画面窗口，然后显示一个标题只有 <code>IntelliJ IDEA</code> 的欢迎窗口，而这时它的编辑器还远未出现；以其中任何一个计时，都会把它的启动时间少算好几秒。按窗口标题匹配，是唯一一种对 Electron 应用、JetBrains IDE 和 JavaFX 应用都含义一致的定义。",
    flags:
      "每个编辑器都需要一个参数，使其只打开被测内容、不恢复其他任何东西：Editora 使用 <code>--no-session --new-instance</code>，打开项目时还加上 <code>--project</code>，因为仅传入文件夹参数时，其标题只是 <code>Editora</code>，没有可供匹配的项目名。VS Code 使用 <code>-n --disable-workspace-trust</code>。IntelliJ 没有这样的参数，因此事先把项目文件夹加入了它的受信任路径，以免信任对话框阻塞运行。",
    limits:
      "窗口出现并不等于其中的文件已可阅读，而这里测量的是前者。对 Editora 来说两者相差约 {gap}&nbsp;ms；另外两个编辑器则无法从外部测量，因此这些数据对三者而言都只是一个较早的界限，而不是对何时可以开始阅读的同等比较。它们也不是冷启动，不衡量索引何时完成，更不代表你的硬件：它们是在同一台机器上的重新启动，而且三个编辑器在窗口出现后都会继续在后台工作。",
  },

  strengths: {
    heading: "各自的长处",
    rows: {
      keybindings: {
        what: "快捷键",
        editora:
          "五套完整的键位映射（Emacs、CUA、Sublime、VS Code、IntelliJ），每条命令都可重新绑定，另有可叠加在任意键位映射之上的内置 Vim 模式（Alpha）",
        others:
          "VS Code 和 IntelliJ 都能以扩展或插件的形式安装对方的键位映射或 Vim 模拟；Emacs 则自成一派，用 Evil 提供 Vim 按键",
      },
      commands: {
        what: "执行命令",
        editora:
          "一切都是带 ID 的已注册命令，可以通过组合键或 M-x 模糊搜索执行。没有隐藏的操作",
        others:
          "这一理念源自 Emacs 的 M-x。VS Code 的命令面板和 IntelliJ 的 Find Action 在思路上与之相近",
      },
      modes: {
        what: "界面范围",
        editora:
          "一个应用中有四种模式，从禅模式（纯文本）到完整 IDE，每种都只需一条面板命令即可切换（禅模式和专家模式在 Emacs 键位映射中还有组合键）",
        others:
          "VS Code 有 Zen 模式，IntelliJ 有 Zen 和免打扰模式，Emacs 则可以配置成只剩纯文本",
      },
      languages: {
        what: "语言支持",
        editora: "{count} 个语言服务器，可从你的 PATH 中找到，或由 Editora 在设置中安装",
        others:
          "VS Code 的扩展市场要大得多。IntelliJ 的 Java 和 Kotlin 工具比这里的任何东西都更深入",
      },
      debugging: {
        what: "调试",
        editora:
          "通过调试适配器协议（DAP），为 Java、Python、JavaScript 和 TypeScript、Go、Rust、C 和 C++、C#、Ruby、PHP 等提供单步调试。Groovy、Kotlin 和 Clojure 使用 Editora 自带的 JVM 调试器，其他大多数适配器都可以从“设置 → 调试”中安装",
        others:
          "VS Code 通过扩展调试大多数语言。IntelliJ IDEA 内置 Java 和 Kotlin 调试，其付费的 Ultimate 版和插件支持更多。Emacs 使用 dap-mode 或 dape",
      },
      account: {
        what: "账号与遥测",
        editora: "都没有。无需登录，不报告使用情况，无需订阅",
        others:
          "VS Code 默认收集遥测数据（可以关闭）。IntelliJ IDEA 的核心免费，Ultimate 功能需要付费订阅",
      },
      extensibility: {
        what: "可扩展性",
        editora: "提供插件 API 和签名注册表，相比之下规模较小",
        others: "VS Code 有数以万计的扩展，IntelliJ 有成熟的插件市场",
      },
    },
  },

  wrongChoice: {
    heading: "什么时候 Editora 可能不适合你",
    extension:
      "你需要某个特定的扩展。Editora 的插件注册表规模很小，而 VS Code 几乎肯定有你要找的东西。",
    refactoring:
      "你要做大量的 Java 或 Kotlin 重构。IntelliJ 的静态分析和重构工具远远超出了语言服务器所能提供的。",
    emacs:
      "你已经有一套精心调校的 Emacs 配置。Editora 借鉴的是编辑模型，而不是可扩展性；这里没有什么能取代 Elisp。",
  },

  fits: {
    heading: "什么时候它适合你",
    text: "你习惯双手不离键盘，希望每个操作都是一条可以查找或重新绑定的命令。你想要语言服务器、调试器、git 和实时预览，却不想要账号或订阅。你还希望同一个编辑器既能是一张用于写作的白纸，十秒钟后又能成为同一项目的完整 IDE。",
    links: '<a href="/#download">下载 Editora</a>，或<a href="{repo}">阅读源代码</a>。',
  },
} satisfies Translation<"compare">;
