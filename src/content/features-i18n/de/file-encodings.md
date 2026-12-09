---
title: "Dateikodierungen"
summary: "Öffnen Sie eine Datei erneut in der Kodierung, in der sie wirklich vorliegt, oder speichern Sie sie in einer anderen: Shift_JIS, GBK, windows-1251 und jede andere Kodierung, die das JDK kennt. Die Wahl wird pro Datei gemerkt."
description: "Öffnen Sie eine Datei in ihrer tatsächlichen Kodierung erneut oder speichern Sie sie in einer anderen, von Shift_JIS bis windows-1251. Die Wahl wird pro Datei gemerkt."
alt: "Eine Shift_JIS-Textdatei, als ISO-8859-1 geöffnet, ihre Kodierung in der Warnfarbe in der Statusleiste, mit Mit Kodierung erneut öffnen auf Shift_JIS gefiltert"
source: "a393e3a79d54"
---

---
---
Öffnen Sie eine Datei in der Kodierung, in der sie wirklich geschrieben wurde, oder speichern Sie sie in der, die ein anderes Werkzeug erwartet, ohne unterwegs ein Byte zu verlieren. Editora liest UTF-8, sofern keine Byte-Order-Mark oder [`.editorconfig`](/features/editorconfig/) etwas anderes sagt, und eine Datei, die kein gültiges UTF-8 ist, öffnet sich trotzdem mit allen Bytes; ihre Kodierung erscheint in der Statusleiste in der Warnfarbe, weil sie geraten ist.

Klicken Sie auf die Kodierung in der Statusleiste, oder nutzen Sie die Befehlspalette:

- **Puffer: Mit Kodierung erneut öffnen…** liest die Datei in der gewählten Kodierung neu ein. Sind die Bytes darin nicht gültig, ändert sich nichts, und die Statusleiste nennt die erste Stelle, an der es scheiterte.
- **Puffer: Mit Kodierung speichern…** schreibt die Datei ab dem nächsten Speichern in einer anderen Kodierung. Text, den diese Kodierung nicht darstellen kann, wird abgelehnt, unter Angabe des Zeichens und seiner Zeile, statt als Fragezeichen geschrieben zu werden.
- **Jede Kodierung, die die Laufzeitumgebung kennt**: Die gängigen kommen zuerst, nach Schriftsystem gruppiert, von Shift_JIS und GBK bis windows-1251, und die Liste ist auf jedem System dieselbe.
- **Pro Datei gemerkt**: Die Wahl bleibt nach einem Neustart und einer Umbenennung erhalten und funktioniert auch auf einem [entfernten Host](/features/remote-sftp/), wo `.editorconfig` nicht gelesen wird.
- **Sicher**: Ungespeicherte Änderungen werden vor dem erneuten Öffnen bestätigt, und der lokale Verlauf behält eine Kopie.

Siehe den [Leitfaden zu Dateikodierungen](/docs/workspace/#file-encodings).
