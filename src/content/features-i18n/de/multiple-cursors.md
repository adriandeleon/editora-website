---
title: "Mehrere Cursor"
summary: "Einen Cursor beim nächsten Vorkommen, darüber oder darunter, bei jedem Vorkommen oder am Ende jeder ausgewählten Zeile hinzufügen, eine Auswahl in Zeilen aufteilen oder mit <kbd>Alt</kbd>-Ziehen eine Spalten- bzw. Blockauswahl aufziehen, um viele Stellen auf einmal zu bearbeiten."
description: "Cursor beim nächsten oder jedem Vorkommen, darüber, darunter oder an Zeilenenden hinzufügen, eine Auswahl in Zeilen aufteilen oder mit Alt-Ziehen eine Spaltenauswahl aufziehen."
alt: "Fünf Cursor in einer Spalte von Java-Zeilen, an jedem dasselbe Wort getippt"
source: "e4f81e44b9f5"
---

Ändern Sie zehn Stellen auf einmal, statt dieselbe Bearbeitung zehnmal vorzunehmen. Setzen Sie überall dort einen Cursor, wo die Änderung hingehört, tippen Sie einmal, und die Änderung landet an jedem Cursor; `Esc` fasst wieder zu einem zusammen.

## Cursor hinzufügen

- **Alt-Ziehen** zieht eine Spalten- oder Blockauswahl mit einem Cursor in jeder Zeile auf, in jeder Tastenbelegung.
- **Bearbeiten: Cursor beim nächsten Vorkommen hinzufügen** fügt beim nächsten Treffer der Auswahl einen Cursor hinzu.
- **Bearbeiten: Cursor oberhalb hinzufügen** und **Bearbeiten: Cursor unterhalb hinzufügen** stapeln Cursor in den Nachbarzeilen.
- **Bearbeiten: Alle Vorkommen auswählen** setzt einen Cursor auf jedes Vorkommen der Auswahl oder des Wortes unter dem Cursor.
- **Alt+Enter in der Suchleiste** setzt einen Cursor auf jeden Treffer, sodass die Schalter für Groß-/Kleinschreibung, Regex und ganze Wörter der Suche bestimmen, wo einer hinkommt.
- **Bearbeiten: Cursor an Zeilenenden hinzufügen** setzt einen Cursor ans Ende jeder ausgewählten Zeile.
- **Bearbeiten: Auswahl in Zeilen aufteilen** macht aus einer Auswahl eine Auswahl pro Zeile, die sie umfasst.

## Die Menge formen

- **Bearbeiten: Vorkommen überspringen** verschiebt die neueste Auswahl zum nächsten Treffer, statt einen hinzuzufügen.
- **Bearbeiten: Zuletzt hinzugefügten Cursor entfernen** nimmt den jüngsten Cursor zurück, einen nach dem anderen.

## An jedem Cursor bearbeiten

- **Tippen, Tab und Shift+Tab** wirken an jedem Cursor, und die [Zeilenbefehle](/features/line-and-text-tools/) laufen an jedem als ein einziger Rückgängig-Schritt.
- **Bewegung fächert sich auf**: Die Pfeiltasten und `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` und `M-b` bewegen jeden Cursor. Seiten- und Dokumentbewegungen bewegen nur den Hauptcursor.

In der Emacs-Tastenbelegung stehen die Cursorbefehle in der Palette. Die Tastenbelegungen VS Code, Sublime Text und IntelliJ IDEA binden sie wie diese Editoren, etwa `Ctrl+D` für das nächste Vorkommen in VS Code und Sublime Text (`Cmd+D` unter macOS); siehe die [Tastenkürzel](/keybindings/).

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Editor** aus. Siehe den [Leitfaden zum Bearbeiten](/docs/editing/#multiple-cursors).
