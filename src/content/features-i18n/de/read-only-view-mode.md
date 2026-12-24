---
title: "Schreibschutz / Ansichtsmodus"
summary: "Schalten Sie einen Puffer schreibgeschützt, um ohne Bearbeiten zu lesen, mit einem Banner Ansichtsmodus und Blättern wie in einem Pager mit <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Einen Puffer schreibgeschützt schalten, mit Banner Ansichtsmodus und Pager-Tasten. Dateien ab 200.000 Zeilen oder 16 MB, sehr lange Zeilen und minifizierter Code öffnen im Ansichtsmodus."
alt: "Eine Java-Datei im Ansichtsmodus, mit einem bernsteinfarbenen Banner und einer Schaltfläche Bearbeitung aktivieren"
source: "c30667f17414"
---

Lesen Sie eine Datei, ohne sie versehentlich zu ändern. Im Ansichtsmodus sind Tippen und Bearbeitungsbefehle gesperrt, während Hervorhebung, Faltung, Suche und Kopieren weiter funktionieren.

- **Umschalten** mit `C-x C-q` in der Emacs-Tastenbelegung oder mit **Ansicht: Schreibschutz umschalten (Lesemodus)** in der Palette.
- **Ein Banner** über dem Editor sagt, dass die Datei zum Ansehen geöffnet ist, mit einer Schaltfläche **Bearbeitung aktivieren**, wenn die Datei beschreibbar ist.
- **Blättern wie in einem Pager**: Leertaste blättert nach unten, Rücktaste nach oben.
- **Dateien, die Sie nicht schreiben dürfen**, öffnen sich schreibgeschützt, und Speichern fragt nach, bevor es eine ersetzt.
- **Riesige Dateien öffnen im Ansichtsmodus**: ab 200.000 Zeilen oder 16 MB, eine Zeile mit einer Million Zeichen oder minifizierter Code. Das Banner sagt, warum.
- **Pro Datei gemerkt**, sodass eine Datei, die Sie schreibgeschützt geschaltet haben, es bleibt.

Siehe den [Leitfaden zu Schreibschutz und Ansichtsmodus](/docs/editing/#read-only-and-view-mode).
