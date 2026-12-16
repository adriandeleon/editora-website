---
title: "Diff & Merge"
summary: "Vergleichen Sie Dateien, Ordner, Patches und Git-Änderungen nebeneinander oder vereinheitlicht, übernehmen Sie Änderungen Hunk für Hunk und lösen Sie Merge-Konflikte mit einem Drei-Wege-Abgleich."
description: "Diffs nebeneinander und vereinheitlicht für Dateien, Ordner, Patches und Git-Änderungen, mit Wort-Hervorhebung, Hunk-Aktionen und Drei-Wege-Merge."
alt: "Eine Java-Datei neben ihrer HEAD-Version, mit hervorgehobener geänderter Zeile und geänderten Wörtern"
source: "c7dbb1be7dc9"
---

Sehen Sie genau, was sich geändert hat, übernehmen Sie die Teile, die Sie wollen, und lösen Sie Merge-Konflikte, ohne Konfliktmarkierungen von Hand zu bearbeiten.

## Alles vergleichen

- **Eine Datei gegen Git**: **Diff: Mit HEAD vergleichen** (`C-x v =` in der Emacs-Tastenbelegung) oder gegen einen Commit, Branch oder Tag. Ungespeicherte Änderungen zählen mit.
- **Zwei Dateien oder zwei Ordner**, oder eine Datei gegen die Zwischenablage oder leeren Text.
- **Ein ganzer Änderungssatz**: Alle gestagten Änderungen oder Änderungen im Arbeitsbaum, oder eine `.patch`-Datei, öffnen sich als ein Review, das Sie Datei für Datei durchgehen.

## Die Änderungen lesen

- **Nebeneinander oder vereinheitlicht**, mit den geänderten Wörtern innerhalb jeder Zeile hervorgehoben und einer Übersicht über die ganze Datei am rechten Rand.
- **Weniger Rauschen**: Leerraum oder Groß-/Kleinschreibung ignorieren, unveränderte Zeilen einklappen, lange Zeilen umbrechen oder die Seiten tauschen.
- **Zusammengehörige Zeilen ausrichten** mit intelligenter Ausrichtung, sodass eine geänderte Zeile neben ihrer alten Version steht, auch wenn um sie herum Zeilen eingefügt oder entfernt wurden.
- **Code-Intelligenz auf beiden Seiten**: Hover, Gehe zur Definition, Referenzen suchen und In der Karte anzeigen funktionieren in einem Diff, auch auf den Zeilen der Revision selbst.
- **Mehrere Dateien geordnet prüfen**: zuerst Quelltext, dann Tests, Konfiguration und Dokumentation, generierte Dateien beiseitegelegt. Markieren Sie jede Datei als angesehen, oder lassen Sie sich von der KI durchführen.
- **Kommentieren beim Lesen**: Fügen Sie Review-Kommentare zu Zeilen auf der Seite Ihrer Datei hinzu, wie im Editor. Siehe [Git](/features/git/).

## Übernehmen, was Sie wollen

- **Übernehmen Sie eine Änderung** mit den Aktionen in der Randleiste in Ihre Datei, jede rückgängig machbar, oder bearbeiten Sie einen Ergebnisentwurf und speichern Sie ihn.
- **Arbeiten Sie mit Git** direkt aus dem Diff: einen Hunk oder eine einzelne Zeile stagen, unstagen oder verwerfen, einen Hunk kopieren oder die geänderte Zeile im Editor öffnen.
- **Exportieren** Sie den Vergleich als Patch.

## Konflikte lösen

**Merge: Konflikte auflösen** öffnet einen Drei-Wege-Abgleich aus Base, Ours und Theirs von Git. Verträgliche Änderungen werden von selbst kombiniert, jeder verbleibende Konflikt bietet Unsere, Ihre, Beide oder Basis an, und eine vollständige Auflösung speichert und staget die Datei. Änderungen in benachbarten Zeilen zählen wie in Git als ein Konflikt, sodass nichts unbemerkt zusammengeführt wird.

Siehe den [Leitfaden zu Diff und Merge](/docs/diff-merge/).
