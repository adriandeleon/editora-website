---
title: "Tastaturmakros"
summary: "Zeichnen Sie eine Folge von Bearbeitungen auf und spielen Sie sie ab: in der Emacs-Tastenbelegung <kbd>F3</kbd> zum Starten, <kbd>F4</kbd> zum Beenden, <kbd>C-x e</kbd> zum Abspielen. Makros benennen, speichern und an Tasten binden."
description: "Tastaturmakros aus Befehlen und getipptem Text aufzeichnen, als einen Rückgängig-Schritt abspielen und benannte Makros speichern, die zu bindbaren Befehlen werden."
alt: "Die Befehlspalette, gefiltert nach „macro“, mit den Makrobefehlen samt F3, F4 und C-x e"
source: "4420260b2637"
---

Wenn dieselbe Bearbeitung vierzigmal nötig ist, erledigen Sie sie einmal und lassen Editora sie wiederholen. Ein Makro zeichnet die Befehle auf, die Sie ausführen, und den Text, den Sie tippen, und spielt sie exakt ab, einschließlich automatischer Einrückung und automatischem Schließen.

## Aufzeichnen und abspielen

- **Aufzeichnen**: `F3` startet die Aufzeichnung und `F4` beendet sie in der Emacs-Tastenbelegung; `Esc` bricht ab und behält das vorherige Makro.
- **Abspielen**: `C-x e` spielt das letzte Makro ab, und **Makro: Letztes N-mal abspielen** wiederholt es so oft, wie Sie wollen.
- **Alles zählt**: Auch Text, der in die Suchleiste, eine Eingabeaufforderung oder eine Auswahl getippt wird, wird aufgezeichnet, sodass eine Suche als Suche abgespielt wird.
- **Ein Rückgängig-Schritt**: Ein ganzes Abspielen wird auf einmal rückgängig gemacht.

## Die guten behalten

- **Makro: Letztes benennen und speichern** behält ein Makro über Sitzungen hinweg.
- **Jedes gespeicherte Makro ist ein eigener Befehl**, erscheint also in der Palette und bekommt unter **Einstellungen → Tastenbelegungen** ein Tastenkürzel.
- **Makro: Gespeichertes ausführen** und **Makro: Gespeichertes löschen** wählen aus Ihren gespeicherten Makros.

In den Tastenbelegungen CUA und Sublime Text ist `F3` die Suche, daher startet und beendet CUA die Aufzeichnung mit `Ctrl+Shift+R` (`Cmd+Shift+R` unter macOS), und Sublime Text spielt mit `Ctrl+Shift+Q` ab. In jeder Tastenbelegung stehen die Makrobefehle in der Palette.

Siehe den [Leitfaden zu Makros](/docs/macros/#record-and-replay).
