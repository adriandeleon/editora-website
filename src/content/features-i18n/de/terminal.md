---
title: "Terminal"
summary: "Shells im Werkzeugfenster Terminal, auf diesem Rechner oder dort, wo das Projekt läuft: auf einem SSH-Host, in einem Container oder in WSL. Shell-Integration, Suche und anklickbare Pfade."
description: "Shells im Werkzeugfenster Terminal, auf diesem Rechner, einem SSH-Host, in einem Container oder in WSL, mit Shell-Integration, Suche und anklickbaren Pfaden."
alt: "Das Werkzeugfenster Terminal unter einer Java-Datei, ein lokaler Shell-Tab mit einem git-log-Graphen im Projektordner"
source: "30d2eea6d125"
---

---
---
Das Werkzeugfenster **Terminal** führt Shells in Editora aus, eine pro Tab, unterhalb des Editors. Es öffnet sich mit `M-0` in der Emacs-Tastenbelegung, mit ``Ctrl+` `` in den Tastenbelegungen CUA, Sublime Text und VS Code und mit `Alt+F12` in der von IntelliJ IDEA (`Option+F12` unter macOS), und **Terminal hier öffnen** auf einem Tab, einem Ordner im Projektbaum oder in der Brotkrümelnavigation startet eine Shell in diesem Ordner. Einem fokussierten Terminal gehört die Tastatur, sodass `Ctrl+C`, `Escape` und die eigenen Kürzel Ihrer Shell wie in jedem Terminal funktionieren, und `Shift+Escape` führt zurück zum Editor.

- **Dort, wo das Projekt läuft.** Das Terminal eines [entfernten Projekts](/features/remote-sftp/) ist eine Shell auf dessen SSH-Host, und ein Ordner, dessen Werkzeuge in einem Dev-Container oder einer WSL-Distribution laufen, bekommt eine Shell darin. Der Chip jedes Tabs nennt, wo seine Shell läuft. Bricht eine Verbindung ab, bleibt die Ausgabe unter einem Banner **Neu verbinden** stehen.
- **Shell-Integration** für bash und zsh: Der Tab folgt dem Ordner der Shell, `Ctrl+Shift+Up` und `Ctrl+Shift+Down` springen zwischen Prompts, und **Ausgabe des letzten Befehls kopieren** kopiert, was der letzte Befehl ausgegeben hat. Ihre eigenen Startdateien laufen wie gewohnt und werden nie verändert.
- **Öffnen, was die Ausgabe nennt.** `Ctrl`-Klick (`Cmd`-Klick unter macOS) auf einen Dateinamen, ein `path:line:column` aus einem Compiler oder Stacktrace, einen Ordner oder eine URL. Hyperlinks, die Programme ausgeben (OSC 8), funktionieren genauso.
- **Suchen** im Verlauf mit `Ctrl+Shift+F` (`Cmd+F` unter macOS).
- Vollbildprogramme wie vim, htop und less funktionieren, und Programme, die das **kitty keyboard protocol** sprechen, etwa Neovim und Helix, bekommen eindeutige Tasten.
- **Vorab-Echo** zeigt bei einer langsamen Verbindung sofort, was Sie tippen, noch bevor der Host es zurückgibt.
- Programme können **Desktop-Benachrichtigungen** senden (OSC 9 und OSC 777) und in die Zwischenablage kopieren (OSC 52), sie aber nie lesen.
- Eine [Ausführungskonfiguration](/features/run-configurations/) kann ihr Programm in einem Terminal-Tab ausführen, für Programme, die auf den Bildschirm zeichnen oder einzelne Tasten lesen.

Die Farben folgen dem Editor-Design oder einem festen Terminal-Schema wie Solarized, Dracula oder Nord. Die Schrift ist die des Editors, und die Symbole von `eza` und Powerline-Prompts erscheinen, ohne dass eine Nerd Font installiert werden muss. **Einstellungen → Terminal** enthält die Shell, den Verlauf und den Rest.

Siehe den [Terminal-Leitfaden](/docs/terminal/).
