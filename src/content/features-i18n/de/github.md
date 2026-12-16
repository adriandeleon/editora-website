---
title: "GitHub-Integration"
summary: "Prüfen Sie Pull Requests mit Zeilenkommentaren und angesehenen Dateien, senden Sie Reviews ab, öffnen Sie eine Datei an der Cursorzeile auf GitHub und springen Sie aus einem fehlgeschlagenen CI-Log zur Zeile. Nutzt Ihre eigene <code>gh</code>-CLI, sodass Editora nie mit einem Token umgeht."
description: "Prüfen Sie Pull Requests mit Zeilenkommentaren und angesehenen Dateien, senden Sie Reviews ab, verfolgen Sie CI-Prüfungen und öffnen Sie Fehlerlogs an der Zeile, über Ihre gh-CLI."
alt: "Das Werkzeugfenster GitHub mit den Pull Requests eines Repositorys und den Tabs Issues und Runs"
source: "0b47aedfe7bb"
---

Prüfen Sie Pull Requests, verfolgen Sie die CI und springen Sie zu einer fehlschlagenden Zeile, ohne einen Browser zu öffnen. Editora arbeitet über die [`gh`-CLI](https://cli.github.com), bei der Sie angemeldet sind, geht also nie mit einem Token um, und GitHub Enterprise funktioniert ohne zusätzliche Einrichtung.

## Pull Requests prüfen

- **Lesen Sie einen Pull Request im Editor.** **GitHub: Pull-Request-Diff ansehen…** öffnet einen Tab mit den geänderten Dateien, der Beschreibung als gerendertem Markdown und den Zählern `+` und `−` pro Datei. Klicken Sie auf eine Datei, um ihren Diff zu sehen.
- **Gehen Sie die Änderungen durch** mit `n` und `p` in jedem schreibgeschützten Diff, und markieren Sie dabei jede Datei als angesehen, mit GitHubs eigenen Markierungen. **Änderungen seit deinem letzten Review** zeigt nur Neues.
- **Zeilenkommentare.** Der Diff einer Datei zeigt die Review-Threads an ihren Zeilen: Sie können sie lesen, beantworten, auflösen oder wieder öffnen und eigene Kommentare oder Änderungsvorschläge entwerfen.
- **Senden Sie ein Review ab**, um zu genehmigen, Änderungen anzufordern oder zu kommentieren, mit **GitHub: Pull-Request-Review absenden…**. Ihre Entwürfe gehen als Zeilenkommentare mit.
- **Checken Sie einen Pull Request aus**, um lokal daran zu arbeiten.

## Öffnen und teilen

- **Erstellen Sie einen Pull Request** aus den Commits des Branches und der Vorlage des Repositorys, mit einer Auswahl für den Basis-Branch und dem Angebot, den Branch zuerst zu pushen.
- **Öffnen Sie die aktuelle Datei auf GitHub** an der Cursorzeile.

## Finden, was Sie brauchen

- **Ein Werkzeugfenster** für Pull Requests, Issues und Actions-Läufe (`M-g p` in der Emacs-Tastenbelegung). Ein einziges Filterfeld findet alles, was eine Zeile zeigt, sodass `42` und `#42` beide PR 42 finden.
- **Grenzen Sie die Listen ein** nach Status, etwa offen, geschlossen oder gemergt, oder auf Ihre eigenen Einträge, und laden Sie bei Bedarf mehr.

## CI verfolgen

- **CI-Prüfungen in der Statusleiste** für den Pull Request des aktuellen Branches, aktualisiert, während die Prüfungen laufen, mit einer Liste der Prüfungen und ihren Logs nur einen Klick entfernt.
- **Fehlerlogs öffnen sich an der Zeile.** Das Log eines fehlgeschlagenen Laufs öffnet sich in der Konsole Ausgabe, mit anklickbaren Stack-Frames, die auf Ihren lokalen Checkout abgebildet werden.
- **Ein Protokoll** der `gh`-Befehle, die Editora ausgeführt hat, mit Exit-Codes und Dauer, steht im Tab GitHub der Konsole.

Es erscheint nichts, solange die Git-Unterstützung nicht eingeschaltet, `gh` nicht angemeldet ist und das Repository keinen offenen Pull Request, kein Issue und keinen Workflow-Lauf hat.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Versionsverwaltung → GitHub** aus. Siehe den [GitHub-Leitfaden](/docs/github/).
