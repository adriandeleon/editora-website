---
title: "Uitvoerconfiguraties"
summary: "Sla op hoe een hoofdklasse, een script, een programma, een make-doel of een npm-script start, met argumenten, omgeving en een stap vóór het starten, voer het dan uit of debug het vanuit de werkbalk en deel het met het project."
description: "Sla op hoe een hoofdklasse, script, make-doel of npm-script draait, met argumenten, omgeving en een stap vóór het starten, en deel het in het project."
alt: "Een uitvoerconfiguratie voor een Python-script: script, interpreter, argumenten, werkmap, console en Uitvoeren op"
source: "3f163e396522"
---

---
---
Een uitvoerconfiguratie slaat op hoe iets start, zodat je het in de werkbalk kiest en op **Uitvoeren** of **Debuggen** drukt in plaats van argumenten opnieuw te typen. De keuze wordt onthouden over herstarts heen, en een configuratie kan met het project worden gedeeld.

## Wat een configuratie bevat

- **Wat er start**: een hoofdklasse, een script, een programma, een make-doel of een npm-script.
- **Argumenten en omgeving**: programma- en VM-argumenten, en omgevingsvariabelen, waarbij `$NAME` wordt uitgevouwen en `@.env` een `.env`-bestand laadt.
- **Runtime**: een JDK voor deze configuratie, of de interpreter van een script en de opties ervan.
- **Werkmap**, relatief ten opzichte van de projectroot.
- **Uitvoeren op**: deze machine, of een van de [deployments](/features/deployments/) van het project.

## Soorten

Kies een **Type** in **Uitvoeren: Uitvoerconfiguraties bewerken…**:

- een **Java-hoofdklasse**, gevonden via de taalserver of je Maven- of Gradle-build
- een **Python-script** of **Python-module** (`python -m`)
- een **Node.js-script**, of een benoemd **npm-script** dat met de pakketbeheerder van het project draait
- een **shellscript**, uitgevoerd via de shebang
- een **Groovy**-, **Kotlin**-, **Clojure**- of **Scala**-script of -programma, op de JDK van de configuratie
- een **C**-, **C++**-, **Go**-, **Rust**- of **Dart**-programma, gebouwd zoals Debuggen het bouwt
- een **make-doel**

Elke soort behalve shell en make kan worden gedebugd, en een [samengestelde configuratie](/docs/debugging-sessions/#compounds) start meerdere configuraties tegelijk. Een Bash-script debug je in plaats daarvan vanuit zijn eigen tabblad.

## Eerst een stap uitvoeren

Een configuratie kan een opdracht noemen die eerst draait, zoals een build of een codegenerator. Een **exitcode anders dan nul stopt het starten**, dus een verouderd binair bestand draait nooit per ongeluk. Voor Java gebruikt Debuggen die stap als build.

## Delen met het team

**Uitvoeren: Configuraties naar project exporteren** schrijft ze naar `.editora/run-configurations.json`, om te committen naast de [projectinstellingen](/features/projects/). **Uitvoeren: Configuraties uit project importeren** voegt ze weer samen **op naam**, dus twee keer importeren levert nooit dubbele op en de wijziging van een collega werkt de jouwe bij.

## Gemakken

- **Elke configuratie is een opdracht** in het palet, dus ze kan een eigen sneltoets krijgen.
- **Uitvoeren: Uitvoerconfiguratie toevoegen** vult het formulier in vanuit het geopende bestand: het script, de hoofdklasse en een naam.
- **Het formulier toont alleen de velden** die het gekozen type gebruikt, en **Bladeren…** kiest het script, de klasse of het npm-script.
- **Een onvolledige configuratie opent haar formulier** bij het veld dat je nog moet invullen.
- **De keuzelijst in de werkbalk** verschijnt alleen in een project met iets om te starten.

Uitvoerconfiguraties horen bij een [project](/features/projects/). Daarbuiten voer je een bestand uit via de ▶ in de marge (zie [Bestanden uitvoeren](/features/run-files/)).

Zie de [handleiding Programma's uitvoeren](/docs/run-debug/#run-configurations).
