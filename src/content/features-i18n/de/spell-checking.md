---
title: "Rechtschreibprüfung"
summary: "Rote Wellenlinien in Prosa, Kommentaren und Strings, nie in Ihren Bezeichnern, mit Vorschlägen nur einen Rechtsklick entfernt. Englisch, Spanisch und Französisch."
description: "Rechtschreibprüfung für Prosa, Kommentare und Strings auf Englisch, Spanisch und Französisch, mit Vorschlägen, persönlichem und technischem Wörterbuch."
alt: "Ein Markdown-Absatz mit vier falsch geschriebenen, rot unterstrichenen Wörtern"
source: "569b37f9d45f"
---

Tippfehler bekommen eine rote Wellenlinie überall dort, wo Menschen den Text lesen werden, und die Bezeichner Ihres Codes bleiben unberührt, sodass sich die verbleibenden Unterstreichungen zu beheben lohnen.

## Was geprüft wird

- **Prosa** in reinem Text, Markdown, HTML und Typst wird vollständig geprüft, ausgenommen Code, Linkziele und Markup.
- **Quellcode** wird nur in Kommentaren und String-Literalen geprüft.
- **Daten- und Konfigurationsformate** wie JSON, YAML und TOML sind standardmäßig aus. Schalten Sie jeden Dateityp unter **Einstellungen → Rechtschreibung → Dateitypen** ein oder aus.

## Ein Wort korrigieren

- **Rechtsklicken** Sie auf ein markiertes Wort für Vorschläge, **Zum Wörterbuch hinzufügen** oder **Für diese Sitzung ignorieren**.
- **Per Tastatur arbeiten** mit **Rechtschreibung: Nächster Rechtschreibfehler** und **Rechtschreibung: Wort am Cursor korrigieren…** (`M-S-4` in der Emacs-Tastenbelegung). Die Befehle zum Hinzufügen und Ignorieren stehen ebenfalls in der Palette.

## Wörterbücher

- **Englisch** (US und UK), **Spanisch** und **Französisch** werden mit der App ausgeliefert, ohne native Bibliothek zum Installieren. Wählen Sie eines pro Datei mit **Rechtschreibung: Sprache festlegen…**, oder legen Sie den Standard unter **Einstellungen → Rechtschreibung** fest.
- **Ihre Wörter** liegen in `dictionary.txt` und bleiben über Sitzungen hinweg erhalten.
- **Ein technisches Wörterbuch** mit über 2.000 Begriffen wie `async`, `kubernetes` und `worktree` verhindert, dass Programmierbegriffe markiert werden, Plurale und Possessive eingeschlossen.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Rechtschreibung** aus. Siehe den [Leitfaden zur Rechtschreibprüfung](/docs/languages/#spell-checking).
