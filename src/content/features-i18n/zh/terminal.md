---
title: "终端"
summary: "终端工具窗口中的 shell，可在本机或项目运行的地方运行：SSH 主机、容器或 WSL。支持 shell 集成、查找和可点击的路径。"
description: "终端工具窗口中的 shell，可运行在本机、SSH 主机、容器或 WSL 中，支持 shell 集成、查找和可点击的路径。"
alt: "Java 文件下方的终端工具窗口，本地 shell 标签页在项目文件夹中显示 git log 图"
source: "30d2eea6d125"
---

---
---
**终端**工具窗口在 Editora 内、编辑器下方运行 shell，每个标签页一个。在 Emacs 键位映射中用 `M-0` 打开，在 CUA、Sublime Text 和 VS Code 键位映射中用 ``Ctrl+` ``，在 IntelliJ IDEA 键位映射中用 `Alt+F12`（macOS 上为 `Option+F12`）；在标签页、项目树中的文件夹或文件导航路径上使用**在此处打开终端**，会在该文件夹中启动 shell。获得焦点的终端会接管键盘，因此 `Ctrl+C`、`Escape` 和 shell 自己的快捷键都与在任何终端中一样，`Shift+Escape` 则返回编辑器。

- **在项目运行的地方**。[远程项目](/features/remote-sftp/)的终端是其 SSH 主机上的 shell；工具运行在开发容器或 WSL 发行版中的文件夹，会在其中获得 shell。每个标签页上的标签会注明其 shell 在哪里运行。连接断开时，输出会保留在**重新连接**横幅下方。
- **Shell 集成**支持 bash 和 zsh：标签页会跟随 shell 所在的文件夹，`Ctrl+Shift+Up` 和 `Ctrl+Shift+Down` 在提示符之间跳转，**复制上一条命令的输出**会复制上一条命令打印的内容。你自己的启动文件照常运行，且绝不会被修改。
- **打开输出中提到的内容**。按住 `Ctrl` 点击（macOS 上为 `Cmd`）文件名、编译器或堆栈跟踪中的 `path:line:column`、文件夹或 URL。程序打印的超链接（OSC 8）也同样可用。
- **查找**：用 `Ctrl+Shift+F`（macOS 上为 `Cmd+F`）在回滚缓冲区中查找。
- vim、htop 和 less 等全屏程序都能正常工作，支持 **kitty 键盘协议**的程序（如 Neovim 和 Helix）能获得无歧义的按键。
- **预先输入**会在慢速连接上立即显示你输入的内容，而不必等主机回显。
- 程序可以发送**桌面通知**（OSC 9 和 OSC 777）并复制到剪贴板（OSC 52），但永远无法读取剪贴板。
- [运行配置](/features/run-configurations/)可以在终端标签页中运行其程序，适用于在屏幕上绘制界面或读取单个按键的程序。

颜色跟随编辑器主题，也可以使用固定的终端配色方案，例如 Solarized、Dracula 或 Nord。字体与编辑器相同，`eza` 的图标和 powerline 提示符无需安装 Nerd Font 即可显示。**设置 → 终端**中可设置 shell、回滚缓冲区等选项。

参见[终端指南](/docs/terminal/)。
