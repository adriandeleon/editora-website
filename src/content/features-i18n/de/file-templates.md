---
title: "Dateivorlagen"
summary: "Neue Datei aus Vorlage: Gerüste aus einer oder mehreren Dateien, die Autor, Datum, Dateinamen und Paket für Sie ausfüllen, mit 37 mitgelieferten Vorlagen und Platz für eigene."
description: "Neue Datei aus Vorlage: 37 mitgelieferte Vorlagen aus einer oder mehreren Dateien, die nach ihren Variablen fragen, dazu eigene Vorlagen."
alt: "Die Auswahl Neue Datei aus Vorlage mit Vorlagen für Java, HTML, Markdown, Python und Shell"
source: "0c04bb1b1332"
---

Beginnen Sie eine Datei mit einer Vorlage statt mit einer leeren Seite oder einer Kopie der letzten. **Vorlage: Neue Datei aus Vorlage…**, `C-c C-n` in der Emacs-Tastenbelegung oder die Schaltfläche in der Symbolleiste, fragt nur nach dem, was sie nicht selbst ausfüllen kann, und jedes Feld ist vorbelegt, sodass **Erstellen** allein eine funktionierende Datei ergibt.

## Was mitgeliefert wird

Editora liefert 37 Vorlagen mit:

- **Code**: eine Java-Klasse, ein JUnit-5-Test, Python-, Node.js-, Shell- und Zsh-Skripte, eine HTML-Seite und eine Maven-`pom.xml`.
- **XML**: ein Schema, ein XSLT-Stylesheet und eine an ein Schema gebundene XML-Datei, die von Anfang an validiert.
- **Dateien, die Editora als Vorschau zeigt oder ausführt**: Markdown, Typst, Mermaid, Markwhen und HTTP-Requests mit Umgebungsdateien.
- **Schreiben**: eine README, ein Changelog, ein Decision Record, ein Blogbeitrag und Besprechungsnotizen.
- **Projektdateien**: MIT- und Apache-2.0-Lizenzen, `.gitignore`, `.editorconfig`, GitHub-Vorlagen für Issues und PRs sowie ein Java-Dockerfile.
- **Ganze Projekte**: Vorlagen aus mehreren Dateien beginnen ein Projekt; siehe [Ein Projekt beginnen](/features/starting-a-project/).

## Wie sie ausgefüllt wird

- **Variablen** wie Autor, Datum, Dateiname und Paket werden für Sie ausgefüllt, und der Cursor landet dort, wo die Vorlage es vorsieht.
- **Nichts wird überschrieben**: Vor dem Schreiben listet eine Vorlage alle Dateien auf, die bereits existieren.
- **Passt zum Projekt**: Dateien folgen seiner `.editorconfig`, und ein Skript, das mit `#!` beginnt, wird ausführbar gemacht.

## Eigene Vorlagen

Legen Sie Vorlagen unter `~/.editora/templates/` ab, oder kopieren Sie mit **Vorlage: Benutzervorlagen bearbeiten…** eine mitgelieferte und ändern Sie sie.

Siehe den [Leitfaden zu Dateivorlagen](/docs/snippets-templates/#file-templates).
