---
title: "Projektkarte"
summary: "Sehen Sie ein Projekt als <strong>Karte</strong>: Ordner als Spalten auf einer Arbeitsfläche, Code, dem Sie folgen, als verbundene Karten, Branch-Review, Abhängigkeiten und Hotspots sowie Rundgänge, die ein Team durch den Code führen."
description: "Ein Projekt als Karte in eigenem Fenster: Ordnerspalten auf einer Arbeitsfläche, Code-Karten, Aufrufer und Hierarchien als verbundene Karten, Hotspots und Rundgänge."
alt: "Die Projektkarte: durch Kurven verbundene Ordnerspalten, eine ausgewählte Java-Datei und ihre Spalte Struktur"
source: "99e3e13bd762"
---

---
---
Die Projektkarte legt ein [Projekt](/features/projects/) als Ordner auf einer Arbeitsfläche aus, mit dem Code in Karten daneben, sodass Sie eine Codebasis erkunden, einer Aufrufkette folgen oder einen Branch prüfen können, ohne den Überblick zu verlieren. Sie öffnet sich in einem **eigenen Fenster**: `C-c o m` in der Emacs-Tastenbelegung, `Alt+Shift+1` in den anderen (`Cmd+Shift+1` unter macOS) oder über die Schaltfläche **Karte** im Werkzeugfenster Projekt.

## Ordner durchstöbern

- **Spalten** öffnen die Inhalte eines Ordners in der nächsten Spalte, und der Pfad dorthin bleibt auf dem Bildschirm.
- **Ordnerketten mit nur einem Unterordner** wie `src/main/java/com/acme` öffnen sich als eine Spalte.
- **Schwenken und zoomen** mit Ziehen und dem Mausrad. Herausgezoomt werden Spalten zu beschrifteten Blöcken, sodass auch ein großes Projekt hineinpasst.
- **Aktive Datei anzeigen** mit `C-c o r` in der Emacs-Tastenbelegung, `Alt+F1` in den anderen, zeigt die Datei, die Sie gerade bearbeiten.
- **Gemerkte Orte**: Geöffnete Ordner, Auswahl, Zoom und Karten kommen nach einem Neustart zurück.

## Code in Karten lesen

![Eine schreibgeschützte Vorschaukarte für Shelf.java auf der Projektkarte, geöffnet neben der Spalte der Datei und mit ihrer Zeile durch einen Verbinder verknüpft, mit Java-Code in Syntaxhervorhebung sowie der letzten Änderung der Datei und den Schaltflächen der Karte im Kopf](/screenshots/docs/project-map-card.png "Eine Vorschaukarte öffnet sich neben der Spalte der Datei, verbunden mit ihrer Zeile.")

- **Vorschaukarten** öffnen sich über das **Auge** einer Datei: schreibgeschützt, hervorgehoben wie im Editor, ungespeicherter Text eingeschlossen, und mit ihrer Zeile verbunden.
- **Deklarationskarten** zeigen eine Klasse oder Methode, gewählt aus der Spalte **Struktur** einer Datei.
- **Wie im Editor**: semantische Farben, Inlay-Hinweise, Probleme und Verwendungszähler sowie eine Randleiste, die Haltepunkte setzt und Tests ausführt.
- **Persönliche Notizen** stehen neben den Zeilen, zu denen sie gehören; wählen Sie Zeilen in einer Karte aus, um eine [Persönliche Notiz](/features/bookmarks-notes/) hinzuzufügen.

## Dem Code folgen

![Aufrufer als Karten zeigen auf Pricing.apply: Die Aufrufer in Shelf.checkout und zwei ShelfTest-Tests öffnen sich als Karten um Pricing.java, jede damit durch eine gestrichelte Kante mit der Beschriftung nach Name verbunden](/screenshots/map/references.png "Ohne laufenden Sprachserver werden die Aufrufer über den Namen gefunden, und die Kanten sagen es.")

- **Gehe zur Definition und Verwendungen suchen** antworten in einer Karte mit weiteren Karten, jede durch eine beschriftete Kante verbunden.
- **Aufrufer, Aufgerufene und Verweise** öffnen sich als Karten um eine Deklaration.
- **Hierarchien und der Symbolgraph** zeigen Aufrufer, Aufgerufene, Ober- und Untertypen einer Methode als Karten zum Durchlaufen.
- **Kein Sprachserver nötig**: Ein laufender [Sprachserver](/features/lsp/) antwortet; ohne ihn gleicht Editora Namen ab und zeichnet diese Kanten gestrichelt.

## Eine Codebasis prüfen und verstehen

![Letzte Änderungen zeigen im Editora-Repository: Zeilen nach Änderungshäufigkeit getönt und unterstrichen, mit einem Tooltip 5 Commits in 90 Tagen, zuletzt: Adrian De Leon, vor 2 Wochen, und Verantwortlich: @adriandeleon aus .github/CODEOWNERS](/screenshots/map/recent-changes.png "Heatmap der letzten Änderungen, mit Commit-Anzahl, letztem Autor und Verantwortlichen im Tooltip.")

- **Änderungen prüfen** zeigt jede geänderte Datei und ihren Diff in einer Karte, oder alles, was Ihr Branch ändert, wie ein Pull Request.
- **Abhängigkeiten** zeigt, was eine Datei oder ein Ordner verwendet und was sie verwendet, gelesen aus den Importzeilen ohne Build.
- **Code-Metriken** bewertet Hotspots: Code, der zugleich komplex ist und oft geändert wird.
- **Letzte Änderungen** tönt jede Zeile danach, wie oft sie in 90 Tagen geändert wurde, und nennt ihre Verantwortlichen aus `CODEOWNERS`.
- **Projektüberblick** fasst README, Build, Sprachen, Einstiegspunkte und Tests auf der ersten Karte einer Sitzung zusammen.

## Suchen und filtern

![Git-Änderungen mit eingeschaltetem Rest ausblenden: Nur die geänderten Dateien und die Ordner dorthin bleiben, mit einem Badge 65 Zeilen ausgeblendet, Zählern gezeigt/gesamt an jeder Spalte und einer Zeile N ausgeblendet unter jeder](/screenshots/map/filters.png "Git-Änderungen mit Rest ausblenden: Nur die geänderten Dateien und ihre Ordner bleiben, und jede Spalte zählt, was sie ausgeblendet hat.")

- **Das ganze Projekt durchsuchen** nach Name oder Pfad, `@` für Deklarationen oder `%` für Text.
- **Filter** behalten nur geöffnete, ungesicherte, von Git geänderte Dateien, Dateien mit Lesezeichen, mit Notizen oder mit Problemen. **Rest ausblenden** nimmt den Rest weg.

## Ansichten speichern und Rundgänge teilen

![Ein laufender Rundgang: Die Leiste zeigt Station 2 von 4, Pricing.discountFor, die Karte hebt die Zeilen dieser Methode hervor, und die Notiz der Station klebt daneben](/screenshots/map/trail.png "Ein Rundgang an seiner zweiten Station: Die Karte zeigt die Zeilen der Station, mit ihrer Notiz daneben.")

- **Arbeitsansichten** bringen genau die Ansicht zurück, die Sie gespeichert haben.
- **Rundgänge** sind geführte Touren: Karten als Stationen, an jeder eine Notiz, abgespielt mit `Ctrl+Right` (`Cmd+Right` unter macOS). Sie liegen in `.editora/map-trails/`, sodass das Team sie committen kann.
- **Drucken, PDF und Exportieren** geben die ganze Karte aus.
- **Tastatur**: Jede Zeile und jede Schaltfläche ist ein Befehl, den Sie an eine Taste binden können.

Siehe den [Leitfaden zur Projektkarte](/docs/project-map/).
