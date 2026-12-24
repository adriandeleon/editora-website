---
title: "Syntaxhervorhebung"
summary: "TextMate-Grammatiken für Dutzende Sprachen, von Java, Python, Rust und Go bis Astro, SQL und Markdown, mit Klammerpaar-Farben und Spracherkennung über die Shebang-Zeile."
description: "Genaue Hervorhebung für Dutzende Sprachen, die das Tippen nie ausbremst, mit Spracherkennung über Shebang oder Modeline und Klammerpaar-Farben."
alt: "Eine Java-Klasse im Design Editora Light, mit Schlüsselwörtern, Typen, Strings und Kommentaren in eigenen Farben"
source: "b256002271b7"
---

Genaue Farben machen Code schneller lesbar und Fehler leichter erkennbar. Editora hebt Dutzende Sprachen mit TextMate-Grammatiken hervor, dem Format, das VS Code und Sublime Text verwenden, und hält die Hervorhebung bei jedem Tastendruck aktuell, ohne Ihr Tippen zu verlangsamen.

## Die richtige Sprache für jede Datei

- **Dutzende Sprachen**: Java, Python, Rust, Go, C und C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown und viele mehr, dazu Konfigurationsformate wie YAML, TOML, INI und Dockerfile.
- **Gemischte Dateien** heben jeden Teil in seiner eigenen Sprache hervor: Frontmatter, HTML und CSS in Astro verwenden die offizielle Astro-Grammatik.
- **Eine Datei ohne aussagekräftigen Namen** bekommt ihre Sprache aus einer Shebang-Zeile wie `#!/usr/bin/env bash` oder einer Modeline von vim oder Emacs.
- **Die Sprachauswahl in der Statusleiste** legt sie von Hand fest, und Sprachserver, Ausführen und das Symbol des Tabs folgen.
- **Vertraute Dateinamen** öffnen sich ohne Erweiterung in der richtigen Sprache, etwa `.bashrc`, `.envrc`, `requirements.txt` und die `BUILD`-Dateien von Bazel.

## Korrekt und schnell

- **Zustandsbehaftet**: Der Grammatikzustand wird von Zeile zu Zeile weitergetragen, sodass Blockkommentare, Heredocs und mehrzeilige Strings korrekt eingefärbt werden.
- **Inkrementell**: Eine Änderung tokenisiert nur ab der geänderten Zeile neu, im Hintergrund, sodass auch eine große Datei flüssig bleibt.
- **Mit Design**: Die Token-Farben folgen dem Editor-Design, das Sie wählen.

## Klammerpaar-Farben

Jedes `()`, `[]` und `{}` wird nach seiner Verschachtelungstiefe eingefärbt, sodass sich „Wie tief bin ich?“ ohne Zählen ablesen lässt. Die Hervorhebung der passenden Klammer beantwortet „Wo schließt *diese* hier?“, und beides lässt sich auf demselben Zeichen kombinieren. Klammern in Strings und Kommentaren werden übersprungen, sodass ein verirrtes `{` in einem String nicht die Farbe jeder Klammer darunter verschiebt.

**Standardmäßig an.** Schalten Sie die Klammerpaar-Farben unter **Einstellungen → Editor** aus. Siehe den [Sprachen-Leitfaden](/docs/languages/#syntax-highlighting).
