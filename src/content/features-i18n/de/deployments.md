---
title: "Bereitstellungen"
summary: "Das Projekt bleibt hier, ausgeführt wird es auf einem SSH-Host. Vor jedem Lauf kopiert Editora das Geänderte in einen Ordner dort und führt das Programm dann in dieser Kopie aus oder debuggt es."
description: "Bearbeiten Sie ein Projekt lokal und führen Sie es auf einem SSH-Host aus oder debuggen Sie es dort: Editora kopiert vor jedem Lauf nur das Geänderte in einen Ordner dort."
alt: "Das Fenster Bereitstellungen mit einer Staging-Bereitstellung: Host, Benutzer, Authentifizierung, Ordner auf dem Host, Auslassen und Optionen"
source: "67107d548ac1"
---

---
---
Mit einer **Bereitstellung** bearbeiten Sie ein Projekt auf diesem Rechner und führen seine Programme auf einem anderen aus: einem Server mit der Datenbank, einer GPU-Maschine oder einem Rechner mit dem passenden Betriebssystem. Quelltexte, Sprachserver, Git und der lokale Verlauf bleiben hier. Es ist das Gegenstück zu einem [entfernten Ordner](/features/remote-sftp/), bei dem das Projekt selbst auf dem Host liegt.

- **Ausführen auf.** Im Fenster Ausführungskonfigurationen wählt **Ausführen auf** zwischen **Diesem Rechner** und einer der Bereitstellungen des Projekts. Ausführen speichert dann die bearbeiteten Dateien des Projekts, kopiert das Geänderte in den Ordner der Bereitstellung und führt das Programm dort aus, mit den Interpretern und Werkzeugen des Hosts und mit Ausgabe, Eingabe und Stoppen über dieselbe Verbindung.
- **Java** wird auf dem Host mit dessen eigenem Maven oder Gradle gebaut. **Debuggen** startet das Programm dort und hängt sich über die SSH-Verbindung an, sodass Haltepunkte und schrittweise Ausführung mit den lokalen Dateien funktionieren.
- **Nur Geändertes wird gesendet**, als ein komprimierter Datenstrom in das `tar` des Hosts. Ordner wie `.git/`, `target/` und `node_modules/` bleiben zurück, ebenso Dateien, die Git ignoriert (mit den Standardoptionen), und **Auslassen** ergänzt eigene Muster. **Beim Speichern hochladen** stellt nach jedem Speichern bereit, ohne etwas auszuführen.
- **Vorsicht mit den Dateien des Hosts.** Eine Bereitstellung entfernt nur Dateien, die sie selbst gesendet hat, fragt nach, bevor sie eine auf dem Host geänderte Datei ersetzt, fragt vor einer ersten Bereitstellung in einen Ordner, der schon Dateien enthält, und verweigert `/`, Systemordner und den Home-Ordner.

**Ausführen ▸ Bereitstellung** enthält **Jetzt bereitstellen**, **Mit bereitgestellter Datei vergleichen** (die aktive Datei neben ihrer Kopie, im Diff-Viewer), **Terminal in der Bereitstellung öffnen** und **Bereitstellungen bearbeiten…**. Eine Bereitstellung nutzt dieselben SSH-Anmeldungen und Host-Schlüssel wie ein entfernter Ordner und dieselbe [Erlaubnis, auf dem Host Befehle auszuführen](/docs/remote/#allowing-a-host-to-run-commands). Auf dem Host wird nichts installiert, und Passwörter werden nie gespeichert.

Siehe den [Leitfaden zu Bereitstellungen](/docs/deployments/#setting-one-up).
