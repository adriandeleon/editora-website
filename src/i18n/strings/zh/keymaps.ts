// Chinese strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "高亮一套键位映射",
  default: "（默认）",
  action: "操作",
  notBound: "未绑定",
  actions: {
    palette: "命令面板",
    save: "保存",
    goToFile: "转到文件",
    findInFile: "在当前文件中查找",
    findInFiles: "在文件中查找",
    replace: "替换",
    toggleComment: "切换注释",
    duplicateLine: "复制行",
    moveLineUp: "上移行",
    undo: "撤销",
    goToDefinition: "转到定义",
    goToLine: "转到行",
  },
  note: "这里显示的是 Windows/Linux 的组合键；macOS 上大多换成 <kbd>&#8984;</kbd>。Emacs 是默认键位映射，保留自己的记法：<kbd>C-</kbd> 表示 Ctrl，<kbd>M-</kbd> 表示 Alt（macOS 上为 Option）。每个绑定都可以在设置中修改；空白单元格只表示该键位映射把这个操作留给了命令面板。",
} satisfies Translation<"keymaps">;
