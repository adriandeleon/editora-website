---
title: "Snippets"
summary: "Ein kurzes Präfix tippen, <kbd>Tab</kbd> drücken und die Lücken ausfüllen. Vorlagen im Stil von VS Code und TextMate, mitgeliefert für 35 Sprachen."
description: "Snippets im Stil von VS Code und TextMate mit Tabstopps, Spiegelungen, Auswahllisten und Variablen, mitgeliefert für 35 Sprachen, dazu eigene in den Einstellungen."
alt: "Die Auswahl Snippet einfügen mit Java-Snippets wie main, class, record, enum und method"
source: "8bbeb2e57d01"
---

Boilerplate kostet nur ein paar Tastendrücke: Tippen Sie einen kurzen Auslöser wie `fori` oder `main`, drücken Sie **Tab** und füllen Sie die Lücken aus, die das Snippet für Sie lässt.

## Ein Snippet verwenden

- **Erweitern** Sie einen Auslöser mit **Tab**, oder wählen Sie eines nach Namen über **Snippet: Einfügen…** (`C-c i` in der Emacs-Tastenbelegung, `Ctrl+J` in der IntelliJ-Tastenbelegung, `Cmd+J` unter macOS).
- **Felder ausfüllen.** Platzhalter sind markiert, sodass Sie sie überschreiben können, **Tab** und **Shift+Tab** wechseln zwischen Feldern, und wiederholte Felder ändern sich gemeinsam.
- **Aus einer Liste wählen**, wo ein Feld Auswahlmöglichkeiten bietet, und am Ende auf der finalen Cursorposition landen.
- **Wissen, wo Sie sind.** Felder sind umrandet, und die Statusleiste zeigt „Snippet 2/3“.

## Erweitert nur, wo Sie es wollen

- **Nicht in Kommentaren oder Strings** und nicht bei einem Membernamen nach einem `.`, sodass Tab dort wie gewohnt einrückt oder vervollständigt.
- **Nicht mitten im Satz in Prosa.** In Markdown und reinem Text erweitert sich ein wortartiger Auslöser nur, wenn er allein in seiner Zeile steht; das Vervollständigungs-Popup bietet ihn trotzdem an.
- **Vor anderen Vorschlägen.** Ein vollständig getippter Auslöser gewinnt gegen einen Wörterbuch- oder KI-Inline-Vorschlag und führt die Vervollständigungsliste des Sprachservers an.

## Was mitgeliefert wird

Snippets werden für 35 Sprachen mitgeliefert, dazu ein Satz für jede Datei. Sie folgen den Idiomen jeder Sprache: Shell-Snippets schreiben `[ ]`-Tests unter `sh` oder `dash` und `[[ ]]` unter bash, und der Java-Satz umfasst Deklarationen, die nach der Datei benannt sind, Logger, Streams, Textblöcke und JUnit-5-Tests.

## Eigene Snippets

- **Snippets hinzufügen oder ändern** für jede Sprache unter **Einstellungen → Snippets** oder in `~/.editora/snippets/<language>.json`. Ihr Snippet ersetzt ein mitgeliefertes mit demselben Auslöser.
- **Deaktivieren** Sie ein mitgeliefertes Snippet, das Sie nie haben wollen.

Siehe den [Leitfaden zu Snippets](/docs/snippets-templates/#snippets).
