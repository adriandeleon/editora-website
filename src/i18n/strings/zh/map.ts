// Chinese strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "项目地图",
  heading: "把你的项目画成一张地图",
  lead: "文件树一次只显示一个文件夹。项目地图则在独立窗口的画布上铺开整条路径，把你正在阅读的代码放在旁边，并显示它与其他部分的联系：谁调用了它、最近改了什么、归谁负责。",
  heroCaption: "文件夹沿着流向以列的形式展开；文件的结构在它后面展开。",
  viewFull: "查看原尺寸",
  points: {
    canvas: {
      title: "画布上的列",
      body: "文件夹沿你选择的流向以 Miller 列的方式展开。可以平移，可以在 15% 到 225% 之间缩放，你走过的路径始终留在屏幕上。",
    },
    cards: {
      title: "地图旁的卡片",
      body: "在与某一行相连的卡片中预览整个文件或单个方法。可以固定、搜索，也可以逐个浏览声明。",
    },
    callers: {
      title: "以卡片显示调用者",
      body: "“将调用者显示为卡片”或“将引用显示为卡片”会在声明周围打开每一个调用位置，并用带标签的连线相连。",
    },
    search: {
      title: "搜索整个项目",
      body: "名称、路径片段，用 # 搜索文件、用 @ 搜索声明，边输入边排序，还可以按 Git、笔记等进行筛选。",
    },
    work: {
      title: "工作发生在哪里",
      body: "90 天内的最近更改热度，来自 CODEOWNERS 或 OWNERS 文件的负责人，以及一张项目概览卡片。",
    },
    trails: {
      title: "工作集与导览路线",
      body: "保存一个视图以便回来查看，或录制一段代码导览，供团队提交到仓库。",
    },
  },
  explore: "探索项目地图",
  docs: "阅读项目地图文档",
} satisfies Translation<"map">;
