---
title: "Bestanden en hoofdklassen uitvoeren"
summary: "Voer het bestand dat je bekijkt uit via een ▶ in de marge: een script, een programma of de <code>main</code>-klasse van een project, in de meeste talen die Editora ondersteunt. Uitvoer, invoer en klikbare stacktraces staan in de console Uitvoeren."
description: "Voer een Java-, Python-, Node.js-, shell-, Kotlin-, Ruby-, PHP-, Go- of Rust-bestand en nog veel meer uit via een knop in de marge, met invoer en klikbare stacktraces."
alt: "Een Python-script met een ▶ in de marge, en de uitvoer ervan in het venster Uitvoeren eronder"
source: "676aadc310cb"
---

---
---
Een groene ▶ in de marge voert het bestand uit dat je bekijkt, zonder eerst iets in te stellen. Hij kiest de runtime die het project vraagt, zoals de `.venv`, de `.nvmrc` of de JDK, en werkt ook als taaldiensten uit staan.

## Wat de ▶ uitvoert

- **Scripts**: Python, Node.js en TypeScript, shell, Ruby, PHP, Deno, Elixir en PowerShell.
- **JVM-bestanden**: een Java-programma in één bestand of in compacte vorm, Groovy, Kotlin, Scala en Clojure, elk via de eigen build als die er is.
- **Gecompileerde programma's**: C, C++, Go, Rust en Dart, gebouwd zoals Debuggen ze bouwt, en dan uitgevoerd.
- **Tests**: een testbestand draait onder de eigen runner, zoals pytest, Jest, Vitest, RSpec, PHPUnit of GoogleTest, met elke test vermeld in Testresultaten.
- **Webapps**: Django, Flask, FastAPI, Rails, PHP en Electron starten hun server.

De pagina van elke taal onder [Talen](/docs/languages/) vertelt precies wat de ▶ daar uitvoert.

**Bestand: Uitvoeren** is `C-c r` in het Emacs-sneltoetsenschema en `Ctrl+Shift+B` in het VS Code-sneltoetsenschema (`Cmd+Shift+B` op macOS). **Uitvoeren: Laatste opnieuw uitvoeren** voert het laatste bestand opnieuw uit met dezelfde argumenten.

## De hoofdklasse van een project

In een Maven- of Gradle-project staat een ▶ naast elke `public static void main`, en **Uitvoeren: Hoofdklasse uitvoeren…** kiest er een van. Het classpath komt van de Java-taalserver, of van de build-tool als de server niet is ingesteld.

## De console Uitvoeren

- **Invoer**: de console neemt `stdin` aan, dus programma's die invoer lezen werken, en **Uitvoeren: Programma-invoer beëindigen** beëindigt die.
- **Klikbare stacktraces**: frames van Java, Python en Node.js, shellfouten en pytest-locaties openen het bestand op die regel.
- **Kleuren en voortgangsbalken** verschijnen zoals het programma ze afdrukt.
- **Programma-argumenten** worden per bestand bewaard tussen runs.
- **De runtime** waaronder het programma draait, staat naast de console, zoals *Python 3.13.5*, gelezen uit het programma dat draaide.
- **Stoppen** geeft een Python-programma de kans zijn `finally`-blokken uit te voeren op macOS en Linux.

## Trace, extern en opgeslagen runs

- **Uitvoeren: Uitvoeren met trace** voert een shellscript uit met `bash -x`, en elke getraceerde regel linkt naar de bron.
- Een bestand in een [externe map](/features/remote-sftp/) draait op de host, met dezelfde uitvoer, invoer en Stoppen.
- Voor alles wat je vaker dan eens uitvoert, sla je een [uitvoerconfiguratie](/features/run-configurations/) op.

Zie de [handleiding Programma's uitvoeren](/docs/run-debug/#running-files).
