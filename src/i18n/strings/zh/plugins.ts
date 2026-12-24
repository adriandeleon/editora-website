// Chinese strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "插件注册表 — Editora",
  description:
    "浏览 Editora 插件。插件为编辑器添加命令、工具窗口和集成，可从内置注册表安装。",
  heading: "插件",
  lead: "Editora 是可扩展的。插件可以添加命令、快捷键、工具窗口、编辑器菜单项和状态栏段。它们用 Java 编写，或在清单中声明。下面的 {count} 个插件来自官方注册表；你也可以从磁盘上的 <code>.zip</code> 安装插件。",
  installing: "安装",
  steps: {
    enable:
      "在<strong>设置 → 插件</strong>中启用插件（默认关闭，简易界面模式下也会关闭）。",
    browse:
      "点击<strong>浏览插件…</strong>（或从命令面板运行 {browse}）从注册表安装，或点击<strong>从文件安装…</strong>安装本地 <code>.zip</code>。",
    review:
      "阅读<strong>启用 <em>名称</em> <em>版本</em>？</strong>对话框，其中列出了插件能够执行的操作，然后选择<strong>启用</strong>。如果取消，则不会安装任何东西。",
    restart: "重启 Editora 以加载新安装的插件。",
  },
  trust:
    '插件以完全权限运行，没有沙箱隔离，因此只安装你信任的插件。要编写自己的插件，请参阅<a href="{docs}">插件文档</a>。',
  catalog: "目录",
  viewSource: "查看源代码 →",
  registry: "完整的注册表位于 {link}。",
} satisfies Translation<"plugins">;
