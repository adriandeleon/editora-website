---
title: "Einstellungssynchronisierung"
summary: "Hält Ihre Snippets, Abkürzungen, Vorlagen, Ihr persönliches Wörterbuch und Ihre Tastenkürzel auf jedem Computer gleich, über ein privates Git-Repository, das Ihnen gehört. Standardmäßig aus."
description: "Snippets, Abkürzungen, Vorlagen, Ihr Wörterbuch und Tastenkürzel zwischen Computern synchronisieren, über ein privates Git-Repository, das Ihnen gehört. Standardmäßig aus."
alt: "Einstellungen → Synchronisierung mit einer Repository-URL, den Schaltflächen Verbinden und Auf GitHub erstellen und der Auswahl, was synchronisiert wird"
source: "1931ab47d173"
---

Legen Sie ein Snippet auf dem Laptop an und finden Sie es auf dem Desktop wieder. Es gibt kein Editora-Konto und keinen Server: Die Synchronisierung läuft über ein privates Git-Repository, das Ihnen gehört, und meldet sich mit Ihren eigenen Git-Zugangsdaten an.

## Einrichten

- **Verbinden** Sie unter **Einstellungen → Synchronisierung**, indem Sie die Repository-URL einfügen, oder verwenden Sie **Auf GitHub erstellen…**, wenn `gh` angemeldet ist. Verbinden zeigt zuerst, was das Repository mitbringen würde.
- **Ihre eigenen Zugangsdaten.** Die Synchronisierung verwendet Ihren Git-Credential-Helper oder SSH-Schlüssel, und Editora sieht nie ein Token. Eine Repository-URL, die ein Passwort oder Token enthält, wird abgelehnt.
- **Mehrere GitHub-Konten.** Die Synchronisierung findet das `gh`-Konto, das das Repository lesen kann, und verwendet es auch nach `gh auth switch` weiter.

## Wann synchronisiert wird

- **Von selbst** nach dem Start, kurz nachdem Sie etwas geändert haben, und alle 15 Minuten. Automatische Synchronisierungen fragen nie nach.
- **Auf Abruf** mit **Einstellungssynchronisierung: Jetzt synchronisieren**. Eine laufende Synchronisierung können Sie abbrechen, bis sie beginnt, Dateien auf diesem Computer zu schreiben.

## Wenn zwei Computer uneins sind

- **Eintrag für Eintrag.** Zwei Computer, die jeweils ein Snippet hinzugefügt haben, behalten beide. Hat sich derselbe Eintrag auf beiden geändert, behält der synchronisierende seine Version, und die andere bleibt in der Historie des Repositorys.
- **Zuerst Sicherungen.** Dateien, die eine Synchronisierung ersetzt, werden in einen Sicherungsordner im Konfigurationsverzeichnis kopiert.
- **Fehler gut sichtbar.** Eine fehlschlagende Synchronisierung zeigt „Sync ⚠“ in der Statusleiste, und die Seite Synchronisierung zeigt eine Markierung Verbunden, Nicht verbunden oder Synchronisierung schlägt fehl und sagt, warum Verbinden abgelehnt wurde.

## Was auf jedem Computer bleibt

Geänderte Tastenkürzel werden für jede Tastenbelegung synchronisiert, nicht aber, welche Tastenbelegung ein Computer verwendet. Andere Einstellungen in `settings.json`, Makros und Designs bleiben lokal.

**Standardmäßig aus.** Schalten Sie es unter **Einstellungen → Synchronisierung** ein, indem Sie ein Repository verbinden. Siehe den [Leitfaden zur Einstellungssynchronisierung](/docs/settings-sync/#setting-it-up).
