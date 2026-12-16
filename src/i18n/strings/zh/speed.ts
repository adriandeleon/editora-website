// Chinese strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "{month}在 M5 MacBook Pro 上使用 Editora {measured} 测得。",
  asOfStale: "{month}在 M5 MacBook Pro 上使用 Editora {measured} 测得；尚未在 {version} 上重新测量。",
  caption: "从启动到编辑器中显示你的文件的窗口出现所用的时间。",
  methodology:
    "每个编辑器五次计时运行的中位数（之前先进行一次被舍弃的预热运行），全部在同一台 14 英寸 MacBook Pro（Mac17,2）上完成：Apple M5，10 核（4 个性能核，6 个能效核），16 GB 内存，Apple 1 TB 内置 SSD，macOS 27.0（版本 26A428），接通电源，输出到一台 5120×2880 外接显示器。每次运行都在不加载项目或工作区的情况下打开同一个 710 行的 Markdown 文件。每次运行之间都会完全退出每个编辑器，并以相同方式启动。计时在该编辑器拥有的某个窗口标题中出现文件名时停止，而不是在启动画面出现时：IntelliJ 会在其编辑器出现之前很久就显示启动画面和欢迎窗口。这一时刻是窗口出现的时刻，早于文件文本被绘制的时刻——根据 Editora 自身的测量，它显示该文件的第一帧出现在 {firstPaint}，而这里的数值是 {window}；另外两个编辑器也各有一段这样的间隔，只是我们无法从外部测量。这些都是在页面缓存已预热时的重新启动，而不是首次启动，也都没有计入之后继续进行的后台工作。",
  more: '<a href="/compare">完整的测量方法和项目文件夹对比</a>。',
} satisfies Translation<"speed">;
