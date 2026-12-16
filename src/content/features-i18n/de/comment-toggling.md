---
title: "Kommentare umschalten"
summary: "Eine Taste kommentiert die Zeile oder Auswahl in der Syntax der jeweiligen Sprache aus oder wieder ein: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> und so weiter."
description: "Eine Taste kommentiert die Zeile oder Auswahl in der Syntax der Sprache aus oder ein, behält die Einrückung bei und rührt nie eine Shebang-Zeile an."
alt: "Eine Java-Methode, als ein Blockkommentar auskommentiert, mit hervorgehobenen Zeilen"
source: "ff4ceaa7b5da"
---

Kommentieren Sie eine Zeile oder einen Block mit einer Taste aus, in welcher Sprache auch immer, und drücken Sie sie noch einmal, um den Code zurückzuholen.

- **Eine Taste** für jede Sprache: **Bearbeiten: Kommentar umschalten** ist `M-;` in der Emacs-Tastenbelegung und `Ctrl+/` in den anderen Tastenbelegungen (`Cmd+/` unter macOS).
- **Die richtige Syntax**: `//` und `/* */` in Java und C-artigen Sprachen, `#` in Python, Shell und YAML, `<!-- -->` in HTML, XML und Markdown, `--` in SQL und so weiter.
- **Zeilen oder Blöcke.** Eine einzelne Zeile bekommt einen Zeilenkommentar und eine mehrzeilige Auswahl einen Blockkommentar, oder eben die Form, die die Sprache hat.
- **Saubere Markierungen.** Die Einrückung bleibt erhalten, und die Kommentarzeichen mehrerer Zeilen stehen in einer Spalte.
- **Skripte bleiben ausführbar.** Eine `#!`-Shebang-Zeile wird nie auskommentiert, und ein Shell-Here-Document bleibt unangetastet, sofern Sie nicht die Zeile auswählen, die es öffnet.
- **Richtet sich nach der Datei.** In einer INI-Datei wie `setup.cfg` ist das Kommentarzeichen das, das die Datei verwendet.

Siehe den [Leitfaden zu Kommentaren](/docs/editing/#comments).
