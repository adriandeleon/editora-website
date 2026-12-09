---
title: "Externe Werkzeuge"
summary: "Definieren Sie eigene CLI-Befehle und führen Sie sie auf der aktuellen Datei oder dem Puffer aus, mit <code>$Name$</code>-Makros, Weiterleitung an stdin und Ausgabe in eine Konsole oder zurück in den Text."
description: "Führen Sie eigene Kommandozeilenwerkzeuge auf der aktuellen Datei oder Auswahl aus, mit $Name$-Makros, Weiterleitung an stdin und Ausgabe in eine Konsole oder den Text."
alt: "Die Auswahl Externe Werkzeuge: Ausführen mit drei Werkzeugen und dem, was jedes mit seiner Ausgabe macht"
source: "a2c480be60ca"
---

Machen Sie aus jedem Kommandozeilenwerkzeug einen Editora-Befehl: Lassen Sie eine Prüfung über die aktuelle Datei laufen, oder leiten Sie die Auswahl durch `jq`, `sort` oder `sed` und setzen Sie das Ergebnis wieder ein.

- **Definieren Sie ein Werkzeug** unter **Einstellungen → Externe Werkzeuge** mit Befehl, Argumenten, Eingabe und Ausgabe. Die Liste ist anfangs leer.
- **Füllen Sie den Kontext ein** mit Makros wie `$FilePath$`, `$SelectedText$` und `$LineNumber$`, acht insgesamt, für die aktuelle Datei, Auswahl, Cursorposition und das Projekt.
- **Schicken Sie ihm Text.** Ein Werkzeug kann die Auswahl oder den ganzen Puffer an die Standardeingabe des Befehls weiterleiten.
- **Wählen Sie, wohin die Ausgabe geht:** in eine schreibgeschützte Konsole, in die Auswahl, in den ganzen Puffer als eine rückgängig machbare Änderung oder an den Cursor.
- **Führen Sie es aus wie jeden Befehl.** Jedes Werkzeug ist ein eigener Befehl in der Befehlspalette, den Sie auf eine Taste legen können, und **Externe Werkzeuge: Ausführen…** und **Externe Werkzeuge: Letztes erneut ausführen** wählen eins aus oder wiederholen es.

Werkzeuge laufen im Hintergrund mit einem Zeitlimit, sodass ein langsames den Editor nie einfriert. Im [einfachen UI-Modus](/features/simple-ui-mode/) sind externe Werkzeuge aus.

Siehe den [Leitfaden zu externen Werkzeugen](/docs/external-tools/#macros).
