// Chinese strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "快捷键 — Editora",
  description:
    "Editora 的五套键位映射（Emacs、CUA、Sublime Text、VS Code、IntelliJ IDEA）：每条命令在 Windows、Linux 和 macOS 上的默认组合键，按领域分组。",
  heading: "快捷键",
  lead: 'Editora 自带五套键位映射，请在下方选择一套。<strong>Emacs</strong> 是默认键位映射；你可以在<strong>设置 → 键位映射</strong>中切换到其中任何一套（或重新绑定任何命令）。每个绑定都对应一条<strong>命令</strong>，因此同样的操作也可以从命令面板执行（参见完整的<a href="/commands">命令列表</a>）。',
  legend: {
    emacs:
      "组合键按 Editora 的写法书写。<strong>Emacs</strong> 键位映射在所有平台上都使用 Emacs 记法：<kbd>C-</kbd> 表示 Control，<kbd>M-</kbd> 表示 Alt / Option（Meta），<kbd>S-</kbd> 表示 Shift，<kbd>Cmd-</kbd> 表示 Command；以空格分隔的按键表示依次按下，例如先按 <kbd>C-x</kbd> 再按 <kbd>C-s</kbd>。",
    others:
      "其他键位映射使用平台自身的记法：Windows 和 Linux 上为 <kbd>Ctrl+Shift+P</kbd>，macOS 上 <kbd>⌃</kbd> 表示 Control，<kbd>⌥</kbd> 表示 Option，<kbd>⇧</kbd> 表示 Shift，<kbd>⌘</kbd> 表示 Command，例如 <kbd>⇧⌘P</kbd>。如果一条命令有多个组合键，第一个就是 Editora 在菜单和命令面板中显示的那个。",
  },
  platform: "平台",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} 条命令在 Windows 和 Linux 上有默认绑定。",
  macCount: "{count} 条命令在 macOS 上有默认绑定。",
  or: "或",
  note: "<strong>macOS：</strong>Editora 为 CUA、Sublime Text、VS Code 和 IntelliJ 读取单独的 macOS 键位映射，因此有少数组合键的差别不只是把 Ctrl 换成 <kbd>⌘</kbd>；在上方选择 <em>macOS</em> 即可查看。Emacs 键位映射在所有平台上都相同。在 Emacs 键位映射中，Option 死键（<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>）会被操作系统拦截用于输入重音字符，因此在 macOS 上有少数 <kbd>M-</kbd> 组合键（例如 <kbd>M-e</kbd>）无法通过键盘触发。命令面板仍然可用。",
} satisfies Translation<"keybindings">;
