---
title: "Rückgängig-Verlauf"
summary: "Eine Zeitleiste der Datei während des Bearbeitens, ein Checkpoint pro Tipp-Schub. Springen Sie aus einem filterbaren Popup zu jedem jüngeren Stand zurück, ohne vierzigmal Rückgängig zu drücken."
description: "Eine Zeitleiste von Checkpoints in der Sitzung, einer pro Tipp-Schub. Springen Sie aus einem Popup oder einem Werkzeugfenster zu jedem früheren Stand des Puffers zurück."
alt: "Das Fenster Rückgängig-Verlauf neben einer Python-Datei, mit jeder Änderung samt Uhrzeit"
source: "534a7379d336"
---

Kehren Sie zu dem Stand zurück, den die Datei vor ein paar Minuten hatte, ohne immer wieder Rückgängig zu drücken. Editora legt für jeden Tipp-Schub einen Checkpoint an, sodass Sie den gewünschten Stand aus einer Liste wählen können.

- **Einen Checkpoint wählen** mit **Rückgängig-Verlauf: Checkpoint wählen…** (`M-g v` in der Emacs-Tastenbelegung). Jeder Eintrag zeigt die Cursorzeile und die Uhrzeit, und die Liste filtert beim Tippen.
- **Den Sprung rückgängig machen**, wenn Sie den falschen gewählt haben: Das Wiederherstellen eines Checkpoints ist ein einzelner rückgängig machbarer Schritt.
- **Angedockt behalten** im Werkzeugfenster **Rückgängig-Verlauf** (`M-g u` in der Emacs-Tastenbelegung), wo Doppelklick oder Enter zurückspringt. Seine Schaltfläche in der Seitenleiste ist aus, bis Sie sie unter **Einstellungen → Werkzeugfenster** einschalten.
- **Bis zu 50 Checkpoints** pro Datei, innerhalb eines gemeinsamen Speicherbudgets, für die Dauer der Sitzung.

Der Rückgängig-Verlauf ist feiner als der [Lokale Verlauf](/features/local-file-history/), der gespeicherte Versionen über Sitzungen hinweg aufbewahrt. Bei sehr großen Dateien ist er aus. Die anderen Tastenbelegungen führen beide Befehle über die Palette aus.

Siehe den [Leitfaden zum Rückgängig-Verlauf](/docs/undo-history/#the-popup-recommended).
