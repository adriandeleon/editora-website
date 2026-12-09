---
title: "Doctor"
summary: "Eine Übersicht über den Zustand jedes externen Werkzeugs, das Editora verwendet: was gefunden wurde, in welcher Version und wo. Probleme stehen oben, mit einer Schaltfläche <strong>Installieren…</strong> oder <strong>Einschalten</strong>, wo Editora sie beheben kann."
description: "Doctor prüft jedes externe Werkzeug, das Editora nutzen kann, zeigt Fund, Version und Pfad und installiert oder aktiviert, was Sie brauchen."
alt: "Doctor mit Git, der GitHub CLI, ripgrep und den Diagrammwerkzeugen als gefunden, samt Versionen"
source: "c635359f6222"
---

Editora verwendet die auf Ihrem Rechner installierten Werkzeuge, statt eigene Kopien mitzuliefern. Doctor zeigt in einem Tab, was gefunden wurde, welche Version es ist und wo es liegt, und hilft Ihnen, Fehlendes zu ergänzen.

Öffnen Sie es mit **Ansicht: Doctor** aus dem Menü **Werkzeuge** oder der Befehlspalette, von der Willkommensseite oder über die Schaltfläche **Doctor öffnen** im Nachrichtenprotokoll.

## Was geprüft wird

Doctor prüft Git und die GitHub CLI, ripgrep, GnuPG, die Vorschau- und Diagrammwerkzeuge, jeden Sprachserver, den Sie eingeschaltet haben, die Formatierer und Linter, jeden Debug-Adapter, die Interpreter, die Ausführen verwendet, die Build-Werkzeuge, den KI-Anbieter und -Agent, die Container-Engine und WSL sowie jedes Plug-in, das nicht geladen werden konnte. Die Zeilen sind nach Bereichen gruppiert, und ein Bereich, in dem alles in Ordnung ist, klappt sich auf eine Zeile zusammen.

## Nur was Sie nutzen, zählt

- **Probleme zuerst.** **Braucht Aufmerksamkeit** ganz oben sammelt, was fehlt und was gefunden, aber noch nicht nutzbar ist, etwa ein nicht angemeldetes `gh` oder ein JDK, das zu alt ist, um eine Datei auszuführen.
- **Keine Fehlalarme.** Ein fehlendes Werkzeug zählt nur, wenn das Fenster es braucht: Eine Datei dieser Sprache ist geöffnet, das Projekt hat die Markerdatei des Werkzeugs, etwa `pom.xml` oder `go.mod`, oder Sie haben seinen Befehl festgelegt. Andernfalls zeigt die Zeile **Nicht installiert**.
- **Immer aktuell.** Jede Prüfung untersucht den Rechner neu, und die Kopfzeile zeigt, wann sie lief. In einem Projekt auf einem SSH-Host, in WSL oder in einem Container gibt die Kopfzeile an, dass die Zeilen diesen Computer beschreiben.

## Direkt aus der Zeile beheben

- **Installieren…** holt das Werkzeug, **Einschalten** aktiviert eine ausgeschaltete Funktion, **So installieren** erklärt die Schritte, wo Editora es nicht selbst kann, und **Einstellungen…** öffnet die Seite, auf der es konfiguriert wird.
- **Aktualisieren…** erscheint, wenn ein Server, den Editora in einer getesteten Version installiert, älter als diese Version ist.
- **Nach neueren Versionen suchen** ermittelt die neuesten Releases der anderen Werkzeuge, nur wenn Sie darauf klicken, und listet sie unter **Updates verfügbar**.
- **Bericht kopieren** legt den ganzen Bericht samt Editora-Version, Betriebssystem und Java in die Zwischenablage, für einen Fehlerbericht.

Siehe den [Doctor-Leitfaden](/docs/doctor/#reading-the-report).
