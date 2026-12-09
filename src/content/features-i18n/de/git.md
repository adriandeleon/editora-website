---
title: "Git-Integration"
summary: "Natives Git: Branch in der Statusleiste, Änderungsbalken gegenüber HEAD in der Randleiste, ein Werkzeugfenster Commit, Merges und Rebases mit Konfliktlösung, Branches, Remotes, Tags, Stashes und Patches, ein seitenweise geladener Verlauf mit Commit-Graph und Blame."
description: "Git über Ihr eigenes git: Branch in der Statusleiste, Änderungsbalken in der Randleiste, ein Commit-Fenster, Konfliktlösung, Verlauf mit Graph und Blame."
alt: "Das Fenster Commit neben einer Java-Datei: eine geänderte Datei, zwei nicht versionierte und eine eingegebene Commit-Nachricht"
source: "3e97b8416730"
---

Erledigen Sie Ihre tägliche Git-Arbeit, ohne den Editor zu verlassen. Editora führt Ihr eigenes installiertes `git` aus und verhält sich daher genau wie die Kommandozeile, mit Ihrer eigenen Konfiguration und Ihren Zugangsdaten.

## Sehen, was sich geändert hat

- **Der Branch in der Statusleiste**, mit Ahead- und Behind-Zählern und einem Menü, um Branches zu wechseln oder anzulegen, zu pullen, zu fetchen und zu pushen.
- **Änderungsbalken in der Randleiste** markieren hinzugefügte, geänderte und gelöschte Zeilen. Klicken Sie auf einen, um die alten Zeilen zu sehen und diesen Hunk zurückzusetzen oder zu stagen.
- **Der Projektbaum ist nach Status eingefärbt**: hinzugefügte, geänderte, gelöschte, umbenannte und nicht versionierte Dateien, geänderte Ordner farblich getönt.

## Committen

- **Das Fenster Commit** (`M-4` in der Emacs-Tastenbelegung) gruppiert gestagte, geänderte und nicht versionierte Dateien, mit Stagen, Unstagen, Verwerfen und einem Nachrichtenfeld.
- **Commit-Optionen**: Amend, Commit und Push, Sign-off und Letzten Commit rückgängig machen.

## Merge, Rebase und Synchronisieren

- **Laufende Operationen** wie ein Merge, Rebase, Cherry-Pick oder Revert erscheinen in der Statusleiste und im Fenster Commit mit Fortsetzen, Überspringen und Abbrechen.
- **Konflikte** bekommen eine eigene Gruppe und öffnen sich im [Drei-Wege-Abgleich](/features/diff-merge/). Eine abgeschlossene Auflösung staget die Datei.
- **Pullen Sie auf Ihre Art**, nur Fast-Forward, mit Rebase oder Merge, und pushen Sie mit Lease oder zu einem anderen Remote.
- **Verwalten Sie Branches** über das Menü in der Statusleiste: umbenennen, mergen, rebasen auf, Upstream setzen, vergleichen und löschen.
- **Remotes, Worktrees, Tags, Stashes und Patches** haben jeweils eigene Befehle.

## Code prüfen

- **Review-Kommentare**: **Review-Kommentar hinzufügen** zu Zeilen einer Datei oder **Änderung vorschlagen** mit neuem Text. Ein Thread öffnet eine Karte, um zu antworten, ihn aufzulösen, mit Begründung zu verwerfen oder den Vorschlag anzuwenden.
- **Threads folgen ihren Zeilen**, während Sie bearbeiten, und werden veraltet, wenn ihre Zeilen verschwunden sind. **Review-Kommentare** listet sie alle, einschließlich der Befunde von Agenten.
- **Privat gespeichert** in Ihrem Konfigurationsordner oder in der `.editora/reviews.json` des Repositorys, um sie mit Ihrem Team zu teilen.

## Den Verlauf erkunden

- **Der Git-Verlauf** (`C-x v S-l` in der Emacs-Tastenbelegung) blättert mit einem Commit-Graphen durch den gesamten Verlauf. Suchen Sie nach Nachricht, Autor, Inhalt, Datum oder Pfad, und drücken Sie Enter auf einem Commit, um alles zu prüfen, was er geändert hat.
- **Blame** (`C-x v g` in der Emacs-Tastenbelegung) zeigt, wer jede Zeile zuletzt geändert hat. Es kann Leerraum ignorieren, verschobenen Zeilen folgen und eine Zeile durch frühere Revisionen zurückverfolgen.

## Wissen, was ausgeführt wurde

- **Ein Git-Protokoll** in der Konsole Ausgabe listet jeden Befehl, den Sie angestoßen haben, mit Ausgabe, Exit-Code und Dauer. Clone, Fetch, Pull und Push zeigen dort ihren Fortschritt, mit einer Schaltfläche Stoppen.
- **Entfernte Ordner funktionieren auch.** In einem [entfernten Ordner](/features/remote-sftp/) läuft das `git` des Hosts über dieselbe SSH-Verbindung.

Es erscheint nichts, solange `git` nicht gefunden wird. Die Tastenkürzel der anderen Tastenbelegungen stehen auf der Seite [Tastenkürzel](/keybindings/).

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Versionsverwaltung → Git** aus. Siehe den [Git-Leitfaden](/docs/git/#git-integration).
