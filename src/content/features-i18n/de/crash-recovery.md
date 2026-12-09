---
title: "Absturz-Wiederherstellung"
summary: "Ungespeicherte Änderungen, auch in unbenannten Puffern, werden während der Arbeit aufbewahrt und beim nächsten Start angeboten, falls Editora nicht normal beendet wurde. Die Wiederherstellung schreibt nie in Ihre Dateien."
description: "Editora bewahrt eine Wiederherstellungskopie ungespeicherter Änderungen auf, auch aus unbenannten Puffern, und bietet sie nach einem Absturz als ungespeicherte Tabs an."
alt: "Einstellungen → Arbeitsbereich mit eingeschaltetem \"Wiederherstellungskopie ungespeicherter Änderungen aufbewahren\""
source: "5febfd908b4e"
---

---
---
Editora bewahrt von jedem Puffer mit ungespeicherten Änderungen eine Wiederherstellungskopie auf, auch von unbenannten, in jedem Fenster. Die Kopien liegen im Konfigurationsordner und werden während der Arbeit geschrieben.

Wurde Editora nicht normal beendet (ein Absturz, ein Kill, eine Abmeldung, ein Stromausfall), bietet der nächste Start die Änderungen wieder an.

- Die Wiederherstellung öffnet den Text als **ungespeicherte Tabs**. Sie schreibt nie in Ihre Dateien, Sie entscheiden also, was gespeichert wird.
- Eine Datei, die sich inzwischen auf der Festplatte geändert hat, wird markiert.
- Eine Kopie wird entfernt, wenn Sie den Puffer speichern, zurücksetzen oder schließen.
- Wird ein Refactoring unterbrochen, das Dateien verschiebt oder löscht, bietet Editora beim nächsten Öffnen des Projekts an, die Dateien zurückzulegen.

Puffer mit mehr als etwa 16,8 Millionen Zeichen sind nicht abgedeckt. **Datei: Ungespeicherte Änderungen wiederherstellen…** zeigt, was aufbewahrt wird.

**Standardmäßig an.** Schalten Sie sie unter **Einstellungen → Arbeitsbereich** (**Wiederherstellungskopie ungespeicherter Änderungen aufbewahren**) oder mit **Ansicht: Absturz-Wiederherstellung umschalten** aus. Siehe den [Leitfaden zur Absturz-Wiederherstellung](/docs/undo-history/#crash-recovery).
