---
title: "Lokaler Verlauf"
summary: "Schnappschüsse Ihrer Dateien über die Zeit, erstellt beim Speichern, automatischen Speichern und vor einem Neuladen von außen, sodass Sie eine frühere Version vergleichen oder wiederherstellen können, ganz ohne Git."
description: "Schnappschüsse Ihrer Dateien beim Speichern, automatischen Speichern und Neuladen von außen, zum Vergleichen und Wiederherstellen, mit Labels und Wiederherstellung gelöschter Dateien. Ohne Git."
alt: "Das Fenster Lokaler Verlauf: die gespeicherten Versionen einer Java-Datei, eine davon mit dem aktuellen Text verglichen"
source: "f29229a993b6"
---

---
---
Editora bewahrt frühere Versionen Ihrer Dateien auf diesem Rechner auf, sodass sich eine missglückte Änderung, ein verlorener Nachmittag oder ein versehentliches Löschen rückgängig machen lässt, selbst in einem Ordner, der nicht unter Git steht.

## Was aufbewahrt wird

- **Jedes Speichern und automatische Speichern** wird zu einer Revision, und die Version, mit der Sie die Sitzung begonnen haben, wird ebenfalls aufbewahrt.
- **Bevor irgendetwas Ihren Text ersetzt**: Eine Änderung von außen, ein Zurücksetzen, In Dateien ersetzen, ein Schreibvorgang eines KI-Agenten oder ein Verwerfen in Git sichern jeweils zuerst eine Kopie.
- **Gelöschte Dateien**: Wenn Sie in Editora eine Datei löschen, wird vorher ein Schnappschuss erstellt, sodass sie zurückkommen kann.

## Zurückblicken und wiederherstellen

- **Das Fenster Lokaler Verlauf** öffnet sich mit `M-g l` in der Emacs-Tastenbelegung, `Alt+Shift+H` in den anderen (`Ctrl+Cmd+H` unter macOS), und listet die Revisionen der Datei mit Zeitpunkt und Anlass jeder Aufzeichnung.
- **Vergleichen** Sie jede Revision nebeneinander mit der aktuellen Datei, und der Diff folgt Ihren Änderungen.
- **Stellen Sie** die ganze Revision **wieder her**, oder kopieren Sie einzelne Änderungen mit den Pfeilen im Diff zurück. Beides lässt sich rückgängig machen, und nichts wird geschrieben, bis Sie speichern.
- **Labels**: **Lokaler Verlauf: Label setzen…** benennt einen Zeitpunkt, etwa „vor dem Refactoring“, und Versionen mit Label werden länger aufbewahrt.
- **Lokaler Verlauf: Letzte Änderungen…** listet die neuesten Revisionen des Projekts dateiübergreifend.
- **Der Verlauf eines Ordners**: Klicken Sie im Projektbaum mit der rechten Maustaste auf einen Ordner, um jede Datei darin zu sehen, gelöschte durchgestrichen, und eine davon zurückzuholen.

Der Verlauf folgt einer Datei, wenn Sie sie umbenennen oder verschieben, und alte Revisionen werden nach von Ihnen festgelegten Grenzen bereinigt.

**Standardmäßig an.** Schalten Sie ihn unter **Einstellungen → Arbeitsbereich → Lokaler Verlauf** aus. Siehe den [Leitfaden zum lokalen Verlauf](/docs/local-history/).
