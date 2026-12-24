---
title: "Lesezeichen & Notizen"
summary: "Lesezeichen, zu denen Sie zurückkehren, und persönliche Markdown-Notizen zum Code, beide außerhalb Ihrer Quelldateien gespeichert und projektweit aufgelistet."
description: "Zeilen-Lesezeichen mit Markierung in der Randleiste und persönliche Markdown-Notizen zu Wörtern, Zeilen, Bereichen, Dateien und Ordnern, außerhalb Ihrer Quelldateien gespeichert."
alt: "Der Dialog Persönliche Notiz über einer Java-Datei, mit Lesezeichen-Markierungen in der Randleiste"
source: "63e45b21ef3b"
---

Markieren Sie die Stellen, zu denen Sie zurückkehren wollen, und machen Sie sich Notizen zum Code, ohne sie in die Datei zu schreiben. Beides folgt dem Code, wenn er sich ändert, und gehört zu dem [Projekt](/features/projects/), in dem Sie sich befinden.

## Lesezeichen

- **Setzen und entfernen** Sie ein Lesezeichen auf einer Zeile mit `C-c m` in der Emacs-Tastenbelegung oder mit **Lesezeichen hinzufügen / entfernen** im Kontextmenü des Editors. Eine Markierung in der Randleiste zeigt es an, und es kann eine kurze Notiz tragen.
- **Springen** Sie mit `C-c ]` und `C-c [` innerhalb einer Datei oder wählen Sie mit `M-g b` eines aus einer beliebigen Datei. Die anderen Tastenbelegungen haben **Lesezeichen: Springen zu…** in der Befehlspalette.
- **Kürzel**: **Lesezeichen: Kürzel zuweisen** gibt einem Lesezeichen ein Zeichen, und jede Ziffer hat einen Befehl, den Sie auf eine einzelne Taste legen können.
- **Das Fenster Lesezeichen** listet sie dateiübergreifend in einer Reihenfolge Ihrer Wahl, per Ziehen oder Alt+Up und Alt+Down.

## Persönliche Notizen

- **Fügen Sie eine Notiz** zu einem Wort, einer Zeile, einem Bereich, einer Datei oder einem Ordner hinzu, mit `C-c n` in der Emacs-Tastenbelegung oder mit **Persönliche Notiz hinzufügen** im Kontextmenü.
- **Außerhalb der Datei**, daher funktionieren Notizen auch bei schreibgeschütztem, generiertem oder geteiltem Code und für Kontext, der nicht in den Quelltext gehört.
- **Markdown**: Ein kommentierter Abschnitt wird eingefärbt, und beim Darüberfahren erscheint die Notiz gerendert.
- **Sie folgen dem Code** durch Bearbeitungen, Umbenennungen und Änderungen von außen.
- **Finden Sie sie wieder** mit `M-g n` in der Emacs-Tastenbelegung, mit **Notizen suchen** oder im Fenster Persönliche Notizen. Ordnernotizen erscheinen als Tooltips im Projektbaum.
- **Erledigen** Sie eine Notiz mit **Notiz erledigt umschalten**, wenn sie abgeschlossen ist, oder öffnen Sie sie auf dieselbe Weise wieder.
- **Auf der [Projektkarte](/features/project-map/)** stehen Notizen neben den Kartenzeilen, zu denen sie gehören.

**Standardmäßig an.** Schalten Sie Persönliche Notizen unter **Einstellungen → Arbeitsbereich → Funktionen** aus (**Persönliche Notizen aktivieren**). Siehe den [Leitfaden zu Lesezeichen & Notizen](/docs/bookmarks-notes/).
