---
title: "Sprung-Popups"
summary: "Springen Sie per unscharfer Suche zu zuletzt verwendeten Dateien, Symbolen, geöffneten Tabs und Werkzeugfenstern, dazu ein Pfadfinder im Stil von Emacs' <code>find-file</code>."
description: "Unscharfe Auswahllisten für zuletzt verwendete Dateien, Symbole, geöffnete Tabs, Werkzeugfenster, Lesezeichen und Notizen, dazu ein Pfadfinder im Stil von Emacs' find-file."
alt: "Die Auswahl Struktur: Springen zu mit einer Java-Klasse und ihren Methoden"
source: "743ba073ba64"
---

Gelangen Sie überall in einem Projekt hin, ohne die Maus anzufassen. Jede Auswahl öffnet sich mit einem Tastenkürzel, filtert beim Tippen und zeigt in einer Fußzeile ihre Tasten.

- **Zuletzt verwendet: Springen zu…** (`C-x C-r` in der Emacs-Tastenbelegung) öffnet eine Datei erneut, die Sie geöffnet hatten.
- **Struktur: Springen zu…** (`M-g i`) listet die Symbole der aktuellen Datei.
- **Geöffnete Dateien: Springen zu…** (`C-x b`) wechselt zwischen geöffneten Tabs.
- **Werkzeugfenster: Springen zu…** (`M-g t`) öffnet jedes Werkzeugfenster nach Namen.
- **Lesezeichen: Springen zu…** (`M-g b`) und **Zur Notiz springen…** (`M-g n`) erreichen Ihre Lesezeichen und Notizen dateiübergreifend.
- **Datei: Datei suchen…** (`C-x C-f`) ist ein Pfadfinder im Emacs-Stil: Tab vervollständigt, Enter wechselt in einen Ordner oder öffnet eine Datei und legt sie bei Bedarf an, und `C-d` öffnet einen Ordner als Projekt.

**Intelligente Rangfolge**: Jede Auswahl bewertet Ihre Eingabe nach Zusammenhang, Wort- und camelCase-Grenzen und exakter Groß-/Kleinschreibung und hebt die passenden Zeichen fett hervor, sodass `mcon` zuerst `MainController` findet.

Die anderen Tastenbelegungen legen einige davon im Stil ihrer jeweiligen Editoren; siehe die [Tastenkürzel](/keybindings/). Wenn Sie nicht wissen, in welcher Auswahl etwas steckt, nutzen Sie [Überall suchen](/features/search-everywhere/).

Siehe den [Navigations-Leitfaden](/docs/navigation/#jump-pickers).
