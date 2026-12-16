// Chinese strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "禅模式",
    tag: "专注",
    blurb:
      "只有文本。所有工具栏、装订线和缩略图都被隐藏。你开启的功能仍在背后运行。",
    shows: ["只有你的文件"],
  },
  expert: {
    name: "专家模式",
    tag: "专注",
    blurb:
      "窗口外围元素消失，编辑器保持完整：行号、缩略图、状态栏、当前行高亮。",
    shows: ["行号", "缩略图", "状态栏"],
  },
  simple: {
    name: "简易界面",
    tag: "简洁",
    blurb:
      "一个朴素的文本编辑器。熟悉的工具栏和标签页，没有装订线，重量级功能完全关闭。",
    shows: ["工具栏 + 标签页", "无 LSP、git 和调试"],
  },
  full: {
    name: "完整 IDE",
    how: "默认布局",
    tag: "全部功能",
    blurb:
      "完整的界面：开箱即用的 git 和 GitHub、构建工具和实时预览，再加上 {count} 个语言服务器和单步调试（安装相应工具后即可使用）。",
    shows: ["工具窗口", "装订线 + 缩略图", "所有功能均可用"],
  },
  detail: "{name}：查看该模式详情",
  note: "禅模式和专家模式只是<em>隐藏</em>界面，底下的一切都照常运行。简易界面才会关闭重量级功能。每种模式都只需一条面板命令即可切换（禅模式和专家模式在 Emacs 键位映射中还有组合键，见上方），Editora 也可以直接以其中任何一种模式启动（<code>--zen</code>、<code>--expert</code>、<code>--simple</code>）。",
} satisfies Translation<"modes">;
