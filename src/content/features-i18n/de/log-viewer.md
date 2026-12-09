---
title: "Server-Log-Viewer"
summary: "Öffnen Sie eine Logdatei, ein <code>.gz</code>-Log oder einen Live-Stream aus Docker, Kubernetes, journald oder SSH und erhalten Sie Hervorhebung nach Schweregrad, Folgen, Filter nach Level, Muster und Zeit, eine Zusammenfassung und nach Zeit zusammengeführte Logs."
description: "Ein Log-Modus mit Farben je Schweregrad, Folgen, Filtern nach Level, Muster und Zeit, Zusammenfassungen, zusammengeführten Logs und Live-Streams aus Docker, Kubernetes oder SSH."
alt: "Eine .log-Datei im Ansichtsmodus mit farbigen Levels, einem Filterfeld und dem hervorgehobenen Stacktrace eines Fehlers"
source: "7fa64aafbb58"
---

---
---
Editora liest Server-Logs als Einträge, nicht als Zeilen: jedes Level in seiner eigenen Farbe, neue Zeilen, die beim Schreiben hereinlaufen, und Filter, die ein langes Log auf den relevanten Teil zusammenschneiden. `.log`-Dateien öffnen sich so, ebenso rotierte Logs, `catalina.out`, `syslog` und Dateien, deren Inhalt wie ein Log aussieht.

## Lesen

- **Farben je Schweregrad** markieren FATAL, ERROR, WARN, INFO, DEBUG und TRACE im Text und in einem Balken am linken Rand, für die gängigen Formate von Java, syslog, Webservern, .NET und JSON.
- **Warnungen und Fehler auf der Scrollleiste**, in Bernstein und Rot; mit der Maus darüber lesen Sie sie, ein Klick springt hin.
- **Komprimierte Logs** wie `app.log.2.gz` öffnen sich direkt.

## Live folgen

- **Folgen** streamt neue Zeilen, während die Datei wächst, wie `tail -f`, und läuft weiter, wenn das Log rotiert wird. Umschalten mit `C-c C-l t` in der Emacs-Tastenbelegung, `Ctrl+Alt+Shift+L` in den anderen (`Cmd+Option+Shift+L` unter macOS).
- **Sehr große Logs** öffnen sich am Ende, sodass die neuesten Zeilen sofort da sind.
- **Log: Log-Stream öffnen…** folgt `docker logs -f`, `kubectl logs -f`, `journalctl -f`, einer Datei über SSH oder einem beliebigen Befehl, mit denselben Filtern.

## Eingrenzen

- **Level- und Musterfilter** behalten beim Tippen nur, was Sie sehen wollen. `C-c C-l f` in der Emacs-Tastenbelegung setzt den Fokus darauf, `Ctrl+Alt+Shift+F` in den anderen (`Cmd+Option+Shift+F` unter macOS).
- **Ausblenden** entfernt Einträge, die Sie nie sehen wollen, etwa Health-Checks.
- **Ganze Einträge**: Eine passende Zeile bringt ihren Stacktrace mit, Zeilen behalten ihre echten Nummern, und der Balken zählt, was angezeigt wird.
- **Zeiten**: **Log: Gehe zu Zeit…** springt zu einem Zeitpunkt, und **Log: Nach Zeit filtern…** behält die Einträge zwischen zwei Zeiten.
- **Gemerkte Filter**: Ein Log öffnet sich mit den Filtern, die Sie darauf gelassen haben.

## Verstehen

- **Log: Zusammenfassen** berichtet die Levels, die Einträge im Zeitverlauf, die häufigsten Meldungen und die längsten Pausen.
- **Log: Logs zusammenführen…** öffnet mehrere Logs als eines, in der Reihenfolge, in der ihre Einträge geschrieben wurden.

Logs öffnen sich im Ansichtsmodus, schreibgeschützt mit einem Banner **Bearbeitung aktivieren**, und Folgen streamt weiter.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Editor → Logs** aus. Siehe den [Leitfaden zum Server-Log-Viewer](/docs/log-viewer/).
