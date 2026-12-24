// Chinese strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "功能 — Editora",
    description:
      "键盘驱动编辑器 Editora 的全部 {total} 项功能：命令与键位映射、编辑、语言服务器、运行与调试、Git、预览以及项目地图。",
    heading: "功能",
    lead: 'Editora 能做的一切：{groups} 个领域，共 {total} 项功能。每张卡片都会打开一个详情页，并链接到<a href="{docs}">文档</a>；也可以在<a href="/screenshots">截图库</a>中一览全部功能。',
    jumpLabel: "功能领域",
    projectMap: "项目地图",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← 全部功能",
    openShot: "打开原尺寸截图",
    shotSoon: "截图即将推出",
    moreIn: "更多“{group}”功能",
  },
  shotAlt: "Editora 中的“{title}”",
  groups: {
    "Keyboard & commands": "键盘与命令",
    Editing: "编辑",
    "Code intelligence": "代码智能",
    "Run & debug": "运行与调试",
    "Git & diff": "Git 与差异",
    "Docs & diagrams": "文档与图表",
    "Workspace & files": "工作区与文件",
    "Customization & extensibility": "自定义与扩展",
  },
} satisfies Translation<"features">;
