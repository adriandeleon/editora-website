---
title: "HTTP-Client"
summary: "Führen Sie <code>.http</code>- / <code>.rest</code>-Anfragen über ein ▶ in der Randleiste oder eine Taste aus, mit Umgebungen, Variablen, verketteten Anfragen und einer Antwortansicht, die genau zeigt, was gesendet wurde. Basiert auf dem HTTP-Client des JDK."
description: "Führen Sie .http- und .rest-Anfragen im Editor oder mit editora http auf der Kommandozeile aus, mit Umgebungen, Variablen, Verkettung und Tests."
alt: "Eine .http-Datei mit zwei Anfragen und einem Testskript, neben der JSON-Antwort eines 200 OK"
source: "a5d70c7cdf38"
---

---
---
Probieren Sie eine API aus, ohne den Editor zu verlassen. Schreiben Sie Anfragen in eine `.http`- oder `.rest`-Datei, senden Sie eine mit dem grünen ▶ daneben und lesen Sie die Antwort neben der Anfrage, die sie erzeugt hat. Sonst ist nichts zu installieren.

**HTTP: Anfrage an der Cursorposition ausführen** ist `C-c C-c` in der Emacs-Tastenbelegung und `Ctrl+Alt+R` in den anderen Tastenbelegungen (für macOS siehe die [Tastenkürzel](/keybindings/)). **HTTP: Alle Anfragen der Datei ausführen** ist `C-c C-r` in der Emacs-Tastenbelegung.

## Anfragen schreiben

- **Das HTTP-Request-Format von JetBrains**, Anfragen durch `###` getrennt, dazu etwas Syntax des VS Code REST Client.
- **Variablen und Umgebungen**: `{{name}}` kommt aus der Datei, aus einer `http-client.env.json`-Umgebung, die Sie in der Umgebungs-Pille wählen, aus einer `.env`-Datei oder aus einem dynamischen Wert wie `{{$uuid}}`.
- **Verkettung**: Eine Anfrage liest einen Wert aus einer früheren Antwort, sodass eine Anmeldung das Token an den nächsten Aufruf weitergibt.
- **Bodys und Authentifizierung**: Multipart- und Datei-Bodys sowie Kurzschreibweisen für Basic und Digest.
- **Hilfe beim Tippen**: `{{` bietet die gültigen Variablen an, und eine unbekannte Variable wird unterstrichen, mit einer Korrektur, die zu einer Umgebung wechselt, die sie definiert.

## Die Antwort testen

- **`# @assert`-Zeilen** prüfen den Status, einen Header oder einen JSON-Wert ohne jeden Code.
- **JavaScript-Antwort-Handler** führen `client.test(…)`-Skripte im Stil von JetBrains auf Ihrem eigenen Node.js aus.
- **Pre-Request-Skripte** signieren eine Anfrage oder setzen ihre Variablen, bevor sie gesendet wird.
- **Vertrauenswürdige Ordner**: Skripte laufen und Anfragen lesen Ihre Umgebung nur in Ordnern, denen Sie vertrauen, oder nachdem Sie zugestimmt haben.

## Die Antwort lesen

- **Neben der Anfrage**: Die Antwort öffnet sich als Vorschau der `.http`-Datei, mit Status, Zeit und Größe in ihrer Kopfzeile.
- **Tabs** enthalten den Body, formatiert und hervorgehoben, die Header, die Testergebnisse, die Anfrage genau so, wie sie gesendet wurde, und Warnungen.
- **Ergebnisse an jeder Anfragezeile**, etwa `200 OK · 83 ms · ✗ 1 of 3 tests`, und eine klare Meldung, wenn keine Antwort kam.
- **Verlauf**: Die letzten 10 Antworten jeder Datei werden aufbewahrt, mit maskierten Zugangsdaten-Headern.
- **cURL**: **HTTP: Anfrage als cURL kopieren** liefert einen Befehl, den Sie gefahrlos einfügen können, und **HTTP: cURL aus Zwischenablage importieren** übernimmt eine Kopie aus dem Browser.

## Von der Kommandozeile ausführen

`editora http` (`editora-cli http` unter Windows) führt alle Anfragen einer Datei der Reihe nach aus, mit derselben Verkettung, denselben Prüfungen und Handlern, für CI und Skripte. Es nimmt eine Umgebung und Variablen entgegen, schreibt mit `--report` einen JUnit-XML-Bericht und endet mit Exit-Code 1, wenn eine Anfrage oder ein Test fehlschlägt. `editora http --help` listet alle Optionen.

**Standardmäßig an.** Schalten Sie ihn unter **Einstellungen → Web** aus. Siehe den [Leitfaden zum HTTP-Client](/docs/http-client/#writing-requests).
