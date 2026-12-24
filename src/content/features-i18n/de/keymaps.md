---
title: "Tastenbelegungen nach Ihrem Geschmack"
summary: "Wählen Sie <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> oder <strong>IntelliJ IDEA</strong>, legen Sie den <strong>Vim-Modus</strong> über jede davon und belegen Sie jeden Befehl im Tastenkürzel-Editor neu (mehrteilige Tastenkürzel wie <kbd>C-x C-s</kbd> werden unterstützt)."
description: "Fünf vollständige Tastenbelegungen (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA), live umschaltbar, Vim-Modus über jeder davon und ein Editor für mehrteilige Tastenkürzel."
alt: "Die Auswahl Tastenbelegung: Auswählen… mit Emacs, CUA, Sublime Text, Visual Studio Code und IntelliJ IDEA"
source: "1ceae838cb2b"
---

Bringen Sie die Tasten mit, die Ihre Hände kennen. Editora liefert fünf vollständige Tastenbelegungen mit, standardmäßig Emacs, dazu CUA, Sublime Text, VS Code und IntelliJ IDEA, und jede erreicht jeden Befehl.

## Eine Tastenbelegung wählen

- **Live umschalten**: Wählen Sie eine unter **Einstellungen → Tastenbelegungen** oder mit **Tastenbelegung: Auswählen…**, ohne Neustart.
- **Nichts bleibt zurück**: Jede Tastenbelegung belegt dieselben Befehle, ein Wechsel ändert also die Tasten, nicht das, was Sie tun können.
- **Debugger-Tasten überall**: Jede Tastenbelegung belegt den Debugger. CUA und Sublime Text verwenden die Funktionstasten von VS Code, wobei `F11` bei angehaltenem Programm hineinspringt und sonst den Vollbildmodus umschaltet.
- **Vertraute Code-Tastenkürzel**: Die VS-Code-Tastenbelegung behält die von VS Code, etwa `Shift+Alt+O` zum Organisieren der Importe und `Ctrl+Shift+Space` für Parameterhinweise.
- **macOS**: Die Nicht-Emacs-Tastenbelegungen verwenden ⌘ überall dort, wo die [Tastenkürzel-Referenz](/keybindings/) Ctrl zeigt.

## Passen Sie sie an

- **Jedes Tastenkürzel aufzeichnen**: Der Tastenkürzel-Editor zeichnet mehrteilige Tastenkürzel wie `C-x C-s` in der Schreibweise der aktiven Tastenbelegung auf.
- **Neu belegen, entfernen oder zurücksetzen** Sie jeden Befehl, und finden Sie einen Befehl nach Namen oder indem Sie ein Tastenkürzel in beliebiger Schreibweise eingeben.
- **Ihre Tasten reisen mit**: Tastenkürzel für Makros, externe Werkzeuge und Ausführungskonfigurationen folgen Ihnen in eine andere Tastenbelegung.
- **Nur was Sie ändern**: Ihre Anpassungen werden in `settings.json` über der aktiven Tastenbelegung gespeichert.

Auf der Willkommensseite einer frischen Installation werden Sie gefragt, welche Tasten Ihre Finger kennen, mit einer Schaltfläche für jede Tastenbelegung.

## Vim-Modus (Alpha)

- **Die Modi von Vim über Ihrer Tastenbelegung**: Normal-, Einfüge-, Ersetzen- und visueller Modus, Operatoren mit Bewegungen und Textobjekten, Zähler, Register, `.`, Makros, Marken und die `:`-Befehlszeile. Alles, was Vim nicht belegt, behält die Tastenkürzel der Tastenbelegung.
- **Gegen Neovim geprüft** an 345 aufgezeichneten Fällen, mit dem Rückgängig, der automatischen Einrückung, den Snippets und der Vervollständigung des Editors im Einfügemodus.
- **Ihre vimrc**: `~/.editora/vimrc` versteht `set`, die `map`-Familie und einen Leader, und ein Mapping kann jeden Editora-Befehl ausführen.
- **Eingebaut**: vim-surround, sneak und easymotion, mehrere Cursor, `j` und `k` in Werkzeugfenstern und die Modi von Vim in Textbereichen wie der Commit-Nachricht.

Schalten Sie ihn unter **Einstellungen → Tastenbelegungen → Vim** oder mit **Tastenbelegung: Vim-Modus ein/aus (Alpha)** ein. Er ist neu und hat noch Ecken und Kanten; der [Leitfaden zum Vim-Modus](/docs/vim/) listet, was er abdeckt.

Siehe den [Leitfaden zu Tastenbelegungen](/docs/keymaps/#the-five-keymaps).
