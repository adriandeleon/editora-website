---
title: "Intelligente Dateivorschauen"
summary: "Öffnen Sie eine Daten- oder Konfigurationsdatei und erfassen Sie sie auf einen Blick: JSON, YAML, TOML und XML als Bäume, Maven-POMs als Übersichten, OpenAPI als API-Dokumentation, Markwhen als Zeitleisten und crontab, systemd oder Dockerfile in Klartext."
description: "Lesbare Vorschauen für JSON-, YAML-, TOML- und XML-Bäume, Maven-POMs, OpenAPI-Dokumentation, Markwhen-Zeitleisten und crontab, systemd oder Dockerfile in Klartext."
alt: "Eine YAML-Konfigurationsdatei in der geteilten Ansicht: links der Quelltext, rechts ihr Datenbaum mit den Schlüsseln name, version, features und authors und ihren typisierten Werten"
source: "1fcf5bd519ea"
---

Rohe Daten- und Konfigurationsdateien sind schwer zu lesen. Editora gibt jeder eine Vorschau, die zeigt, was die Datei bedeutet, in denselben Ansichten Editor, Geteilt und Vorschau wie bei Markdown.

## Daten und Spezifikationen

- **Datenbäume** für JSON, YAML und TOML, einklappbar und nach Typ eingefärbt, und ein Elementbaum für XML.
- **Maven-POMs als Übersicht**: Koordinaten, Abhängigkeiten, Plug-ins, Properties und Profile in ausgerichteten Spalten statt des allgemeinen XML-Baums. **Maven: POM-Übersicht / XML-Ansicht umschalten** wechselt zurück.
- **API-Dokumentation** für eine OpenAPI-3- oder Swagger-2-Datei: Endpunkte, Methoden-Badges, Parameter, Antworten und Schemas, mit einem Schalter zurück zum Baum.
- **Markwhen-Zeitleisten** für `.mw`- und `.markwhen`-Dateien, mit einer Monatskalenderansicht und JSON-Export.

## Konfigurationsdateien in Klartext

- **crontab**: `30 2 * * 1-5` liest sich als „Um 02:30, Montag bis Freitag“, mit den nächsten Ausführungszeiten.
- **systemd-Units**, mit den nächsten Auslösezeitpunkten eines `OnCalendar=`-Timers.
- **SSH-Konfiguration**, eine Verbindungsübersicht pro Host, und **fstab**-Mounts.
- **Dockerfile**, eine Zusammenfassung pro Build-Stage, und **GitHub Actions**-Workflows, ihre Trigger und Jobs.
- **Fehlerhafte Zeilen werden markiert**, sodass die Vorschau auch Fehler aufdeckt.

## Viewer

- **PDF-Dateien** öffnen sich in einem schreibgeschützten Seitenbetrachter.
- **SVG-Dateien** bleiben bearbeitbar und bekommen eine live gerenderte Vorschau.
- **Binärdateien** öffnen sich als Hexdump.

**Standardmäßig an.** Schalten Sie die Daten-, POM-, SVG- und Konfigurationsvorschauen einzeln unter **Einstellungen → Editor → Dateivorschauen** aus. Siehe den [Leitfaden zu Vorschauen](/docs/previews/).
