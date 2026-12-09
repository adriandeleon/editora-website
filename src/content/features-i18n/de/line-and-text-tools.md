---
title: "Zeilenbefehle und Textwerkzeuge"
summary: "Ganze Zeilen an jedem Cursor einfügen, löschen, auswählen und einrücken; Zeilen sortieren, filtern und Duplikate entfernen; die Auswahl kodieren, dekodieren und maskieren; die Zahl an jedem Cursor erhöhen."
description: "Zeilenbefehle, die an jedem Cursor wirken, dazu Sortieren, Filtern, Umwandeln der Schreibweise, Base64- und URL-Kodierung und Hochzählen von Zahlen."
alt: "Zwölf ausgewählte Map.entry-Zeilen in einer Java-Datei mit der Auswahl String-Manipulation, gefiltert auf sort"
source: "214fafb3a7d8"
---

Die kleinen Bearbeitungen, die Sie den ganzen Tag machen, als Befehle, die an **jedem Cursor** wirken und sich in einem Schritt rückgängig machen lassen.

## Zeilenbefehle

- **Zeile darunter einfügen** (`Ctrl+Enter`) öffnet eine neue, eingerückte Zeile unter der aktuellen, egal wo in ihr der Cursor steht; **Zeile darüber einfügen** (`Ctrl+Shift+Enter`) öffnet eine darüber.
- **Zeile löschen** (`Ctrl+Shift+K`, `Ctrl+Y` in der IntelliJ-Tastenbelegung) löscht die Zeile oder jede Zeile, die eine Auswahl berührt, und behält die Spalte des Cursors. Zwischenablage und Kill-Ring bleiben unberührt.
- **Zeile auswählen** (`Ctrl+L`) wählt die ganze Zeile aus; erneut gedrückt nimmt es die nächste hinzu.
- **Zeilen einrücken** / **Zeilen ausrücken** (`Ctrl+]` / `Ctrl+[`) verschieben die Zeile um die Einrückungseinheit der Datei, egal wo der Cursor steht.
- **Zeile duplizieren** und **Zeile nach oben / unten verschieben** wirken auf die Zeile oder den ausgewählten Block.

Ein zugeklappter Faltbereich wird geöffnet, bevor ein Zeilenbefehl ihn ändert, und eine nummerierte Markdown-Liste, die er ändert, wird wieder fortlaufend nummeriert. Die Tastenkürzel oben sind die der VS-Code-Tastenbelegung (`Cmd` unter macOS). Sublime Text verwendet dieselben, CUA teilt Zeile einfügen und Zeile löschen, und IntelliJ belegt für diese beiden eigene Tastenkürzel. In der Standard-Tastenbelegung Emacs laufen diese Zeilenbefehle über die Befehlspalette; jedes Tastenkürzel steht auf der Seite [Tastenkürzel](/keybindings/).

## String-Manipulation

**Bearbeiten: String-Manipulation…** (`C-c x` in der Emacs-Tastenbelegung) ist eine filterbare Auswahl über all diese Funktionen:

- **Schreibweise**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, Groß-/Kleinschreibung tauschen und ein Durchlauf durch die Stile.
- **Zeilen**: aufsteigend oder absteigend in natürlicher Reihenfolge sortieren (Zahlen nach Wert, ohne Beachtung der Groß-/Kleinschreibung), mit Beachtung der Groß-/Kleinschreibung sortieren, sortieren und Duplikate verwerfen, nach Länge sortieren, umkehren, mischen, Duplikate oder leere Zeilen entfernen, Leerzeichen am Zeilenende entfernen sowie die **zu einem regulären Ausdruck passenden Zeilen behalten** oder **entfernen**. Sie wirken auf die ausgewählten Zeilen oder, ohne Auswahl, auf die ganze Datei.
- **Die Auswahl kodieren und dekodieren**: Base64, URL-Kodierung, JSON-String-Escapes, HTML-Entitäten und `\uXXXX`-Escapes. Bei mehreren Auswahlen wird jede umgewandelt, in einem Rückgängig-Schritt; kann eine Dekodierung eine davon nicht lesen, ändert sie keine.
- **Zahl erhöhen / verringern** ändern die Zahl an jedem Cursor oder die nächste in seiner Zeile: Negative Zahlen, führende Nullen (`007` → `008`) und Hexadezimalzahlen (`0x0f` → `0x10`) behalten ihre Form. In der Emacs-Tastenbelegung sind sie `C-c =` und `C-c -`, und `C-u 10` zählt in Zehnerschritten.

Siehe den [Leitfaden zur String-Manipulation](/docs/editing/#string-manipulation).
