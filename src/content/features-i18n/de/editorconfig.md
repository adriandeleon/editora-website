---
title: "EditorConfig"
summary: "Beachtet die <code>.editorconfig</code> eines Projekts: Einrückungsstil/-größe, Tabulatorbreite, Zeilenende, Zeichensatz, maximale Zeilenlänge sowie Kürzen von Leerzeichen und abschließenden Zeilenumbruch beim Speichern. Standardmäßig an."
description: "Editora folgt der .editorconfig eines Projekts: Einrückungsstil und -größe, Tabulatorbreite, Zeilenenden, Zeichensatz, maximale Zeilenlänge, Kürzen und Zeilenumbruch am Ende."
alt: "Eine .editorconfig-Datei mit Abschnitten für alle Dateien, Java, XML, JSON und YAML"
source: "aa02d7709c80"
---

Editora liest die `.editorconfig` eines Projekts, sodass Ihre Dateien automatisch den Konventionen des Projekts folgen. Beim Öffnen einer Datei ermittelt es die nächstgelegene Konfiguration, indem es den Verzeichnisbaum bis zu einer Datei mit `root = true` hinaufgeht; das nächstgelegene Verzeichnis gewinnt.

Es beachtet die gängigen Schlüssel:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: Tab und Enter richten sich danach, ebenso neue Dateien aus Vorlagen.
- **`end_of_line`** und **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), beim Lesen und Speichern verlustfrei beibehalten. Eine Kodierung, die Sie selbst für eine Datei wählen ([Mit Kodierung erneut öffnen oder speichern](/features/file-encodings/)), hat Vorrang.
- **`max_line_length`**, das das erste [Lineal](/features/rulers-indent-guides/) setzt (`off` blendet alle aus).
- Beim Speichern **`trim_trailing_whitespace`** und **`insert_final_newline`**.

Shell-Skripte behalten LF-Zeilenenden und keine Byte-Order-Mark: `end_of_line = crlf` und `charset = utf-8-bom` werden auf sie nicht angewendet, weil bash ein solches Skript nicht ausführen kann.

Ohne `.editorconfig` gilt weiterhin die globale Einstellung **Einrückungsstil** (Aus Datei erkennen / Leerzeichen / Tabulatoren). **Ansicht: EditorConfig-Unterstützung umschalten** schaltet EditorConfig über die Befehlspalette ein oder aus.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Editor** aus. Siehe den [EditorConfig-Leitfaden](/docs/editorconfig/#supported-keys).
