---
title: "Code-Navigation"
summary: "Zu Symbol springen <strong>ohne Sprachserver</strong>, Sticky Scroll, Definition einsehen, Vorschau-Tabs und Sprünge zu zugehörigen Dateien. Bewegen Sie sich durch den Code, ohne Ihre Stelle zu verlieren."
description: "Zu Symbol und zur Definition springen ohne Sprachserver, Links per Ctrl- oder Cmd-Hover, Sticky Scroll, Definition einsehen, Vorschau-Tabs und zugehörige Dateien."
alt: "Die Auswahl Zu Symbol im Projekt springen über einer Java-Datei, mit Klassen samt Dateien und Zeilen"
source: "fe517bfb8aa8"
---

Navigation braucht zweierlei: Ein Symbol muss **auffindbar** sein, und Sie müssen dorthin springen können, **ohne Ihre Stelle zu verlieren**.

## Finden

- **Zu Symbol im Projekt springen** durchsucht jede Deklaration im Projekt mit Editoras eigenem Index, funktioniert also schon beim ersten Start und in 19 Sprachen ohne installierten Server.
- **Gehe zur Definition** nutzt denselben Index, wenn kein Server läuft: Es sucht den Namen am Cursor erst in der Datei, dann im Projekt.
- **Ein laufender [Sprachserver](/features/lsp/)** liefert bessere Antworten und übernimmt, sobald er gestartet ist.
- **Verlässliche Ergebnisse**: Der Index lässt weg, was er nicht sicher weiß, und schickt Sie daher nie an eine Stelle, die es nicht gibt.

## Die Stelle behalten

- **Sticky Scroll** heftet die Kopfzeilen der umgebenden Bereiche über den Code, sodass Sie tief in einer langen Methode noch sehen, wozu sie gehört.
- **Ctrl-Hover** (Cmd unter macOS) unterstreicht das Symbol unter der Maus, wenn Gehe zur Definition ihm folgen kann; ein Klick führt dorthin.
- **LSP: Definition einsehen** zeigt eine Definition über dem Editor und lässt Ihre Stelle, Scrollposition und Tabs, wie sie waren. Enter macht den echten Sprung; dafür ist ein Sprachserver nötig.
- **Vorschau-Tabs** verwenden beim Stöbern einen einzigen Tab wieder, statt für jede Datei einen zu öffnen. Sein Titel ist kursiv, und wenn Sie die Datei bearbeiten oder richtig öffnen, wird er zu einem normalen Tab.
- **Gehe zu: Zuletzt besuchte Stellen…** listet die Spur der Sitzung mit der Zeile, in der Sie waren, und zeigt beim Durchblättern mit den Pfeiltasten jeweils eine Vorschau.
- **Gehe zu: Zugehörige Datei** (`C-c S-t` in der Emacs-Tastenbelegung) springt zwischen einem Test und dem getesteten Code, einem Header und seiner Implementierung oder einer Komponente und ihrem Stylesheet.

Siehe den [Leitfaden zur Code-Navigation](/docs/code-navigation/#go-to-symbol-in-project).
