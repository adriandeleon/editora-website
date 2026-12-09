---
title: "Einschränken über die Struktur"
summary: "Gehen Sie eine Datei Funktion für Funktion durch: Ein Schalter im Werkzeugfenster Struktur schränkt den Editor auf das angeklickte Symbol ein, und ein Klick auf das nächste wechselt dorthin."
description: "Eine Datei Deklaration für Deklaration lesen: Das Fenster Struktur schränkt den Editor auf das gewählte Symbol ein, wie in Emacs, mit einem Banner Erweitern."
alt: "Eine eingeschränkte Java-Methode: Ein bernsteinfarbenes Banner sagt, dass die Zeilen 39 bis 62 von 74 erreichbar sind, mit Erweitern, daneben das Fenster Struktur"
source: "30e05b352bf9"
---

Eine lange Datei liest sich leichter Funktion für Funktion. Schalten Sie das Einschränken im Werkzeugfenster **Struktur** ein, und jedes gewählte Symbol füllt den Editor allein, während der Rest der Datei aus dem Weg ist, bis Sie erweitern.

## Eine Datei durchgehen

- **Der Schalter**: **Auf Block einschränken**, am Ende der Sortierzeile des Fensters Struktur, schränkt den Editor auf den Block des gewählten Symbols ein.
- **Nächstes Symbol**: Solange der Schalter an ist, schränkt ein Klick oder Enter auf ein anderes Symbol auf dieses ein, statt nur dorthin zu scrollen.
- **Markdown** schränkt eine Überschrift auf ihren Abschnitt ein.
- **Per Tastatur**: `f` kippt den Schalter, solange die Gliederung den Fokus hat, und **Struktur: Einschränkung auf Block umschalten** lässt sich in jeder Tastenbelegung auf eine Taste legen.
- **Von der [Projektkarte](/features/project-map/)**: **Öffnen** auf einer Deklarationskarte öffnet ihre Datei, eingeschränkt auf diese Deklaration.

## Was Einschränken bedeutet

- **Echtes Einschränken wie in Emacs**: Suchen, Ersetzen, Makros und Alles auswählen sehen nur den Bereich, und Speichern schreibt trotzdem die ganze Datei.
- **Sie wissen es immer**: Ein bernsteinfarbenes Banner nennt die angezeigten Zeilen, etwa *Eingeschränkt auf die Zeilen 32–36 von 81*, mit einer Schaltfläche **Erweitern**.
- **Die eigenen Zeilennummern der Datei** bleiben in der Randleiste, der Statusleiste und der Gliederung, und die Gliederung blendet die Zeilen außerhalb des Bereichs ab.
- **Erweitern Sie auf jedem Weg**, um es zu beenden: über das Banner, das Abzeichen in der Statusleiste oder `C-x n w` in der Emacs-Tastenbelegung. Die `C-x n`-Tastenkombinationen aus dem [Emacs-Erbe](/features/emacs-heritage/) schränken ebenfalls ein.
- **Solange eingeschränkt**, pausieren die Sprachserverfunktionen, und Lesezeichen, Notizen und Haltepunkte werden erst gespeichert, wenn Sie erweitern.

Siehe den [Leitfaden zum Emacs-Bearbeitungsmodell](/docs/editing/#the-emacs-editing-model).
