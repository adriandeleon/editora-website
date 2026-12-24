---
title: "智能缩进"
summary: "<kbd>Enter</kbd> 会把下一行放在语言期望的位置，闭合符号与其开启符号对齐，按一次 Backspace 即可清除缩进。"
description: "按语言在回车和输入闭合符号时缩进，Python 采用 PEP 8 悬挂缩进，按一次 Backspace 即可清除缩进。"
alt: "一个 Python 文件，for 语句下的新行被自动缩进"
source: "f102d5a86747"
---

你花在修正空白上的时间会更少：每一新行都从你所写语言的正确深度开始，按一次 Backspace 就能去掉一级缩进。

- **Enter 保持当前行的缩进**，并在代码块开启符号之后增加一级，例如 `{`、Python 或 YAML 中行尾的 `:`、shell 中的 `do` 或 `then`，或一个开始标签。
- **成对符号展开为多行**。在 `{` 和 `}` 之间按 Enter，光标会落在缩进的新行上，闭合符号移到下一行。
- **闭合符号自动对齐**。输入 `)`、`]`、`}` 或 `end`、`fi`、`done` 等闭合关键字时，该行会回退到与其开启符号对齐。

## 各语言中的表现

- **Python** 遵循 PEP 8：`else`、`except` 和 `finally` 与其 `if` 或 `try` 对齐，在 `return` 或 `pass` 之后按 Enter 会退出一级，未闭合的括号会产生悬挂缩进。**Tab** 会给一行加上按 Enter 时会得到的缩进。
- **Shell 脚本**按 shfmt 的排版方式缩进：`case` 的分支体缩进，`fi`、`done` 和 `esac` 对齐，here-document 的结束标记保持在行首，确保 bash 仍能找到它。
- **花括号语言**（如 Java、JavaScript 和 TypeScript）会缩进 `case` 分支体、不带花括号的 `if` 下的单条语句、未闭合调用中的下一个参数，以及 `.` 链式调用。在 `/** … */` 中按 Enter 会以 ` * ` 继续注释。

## Backspace 和缩进风格

- **智能 Backspace** 按一次即可清除一行的全部缩进；在自动缩进的空行上，会跳回上一行的末尾。在 Python 和 YAML 中，缩进属于语法，因此一次只删除一级。
- **制表符或空格**从文件中读取。Python 文件若以 Python 会拒绝的方式混用两者，状态栏会显示“混合缩进”。

参见[编辑指南](/docs/editing/#auto-indent)。
