---
title: "Build-tools"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, de Clojure CLI, Leiningen en Babashka krijgen elk een toolvenster met taken en een streamende console."
description: "Takenvensters en streamende consoles voor Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, de Clojure CLI, Leiningen en Babashka."
alt: "Een pom.xml naast het toolvenster Maven, met de lifecyclefasen en profielen"
source: "a9bea32cb289"
---

Bouw een project zonder de commando's ervan uit je hoofd te leren. Elke build-tool die Editora vindt, krijgt een **toolvenster met taken**: een boom van zijn goals, scripts of targets, waarin een dubbelklik of Enter er een uitvoert en de uitvoer naar de console van die tool streamt. De strook van het venster verschijnt zodra het markeringsbestand van de tool gevonden is, en de lijst laadt meteen, ook offline.

De mini-werkbalk heeft **Uitvoeren**, **Opnieuw laden**, **Stoppen** en **Aangepast uitvoeren…**, en de acties van elke tool staan in het palet als doorzoekbare pop-up, zoals **Maven: Acties tonen**.

## Wat elke tool toont

- **Maven** (`pom.xml`): lifecyclefasen, de profielen van de pom als selectievakjes, en de goals van elke plug-in. Gebruikt bij voorkeur `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): de gangbare taken, plus **Alle taken laden…**. Gebruikt bij voorkeur `./gradlew`.
- **npm** (`package.json`, het venster **Pakketscripts**): elk script, plus `install` en `ci`, uitgevoerd met de eigen npm, pnpm, yarn of bun van het project.
- **Cargo** (`Cargo.toml`): de standaard-subcommando's, elke `[[bin]]` en `[[example]]`, en een schakelaar voor `--release`.
- **Go** (`go.mod`): de standaard-subcommando's over de hele module.
- **sbt** (`build.sbt`): de gangbare taken, plus **Alle taken laden…** met die van elk subproject.
- **Mill** (`build.mill`, `build.sc`): compile en test van elke module, plus **Alle taken laden…**. Gebruikt bij voorkeur `./mill`.
- **Scala CLI** (`project.scala`): de commando's ervan over de projectmap.
- **Clojure CLI** (`deps.edn`): de aliassen die iets uitvoeren, zoals `-M:test` of `-X:build`, plus de afhankelijkheidsboom en het classpath.
- **Leiningen** (`project.clj`): de gangbare `lein`-taken, zoals `run`, `test` en `uberjar`.
- **Babashka** (`bb.edn`): één item per taak.

Ontbreekt een pakketbeheerder, dan staat erbij hoe je hem krijgt, en een mislukt npm-script zonder `node_modules` stelt voor eerst te installeren.

## De JDK, Maven en Gradle van het project

Een Java-project wordt gebouwd, uitgevoerd, gedebugd en geanalyseerd met de versies die het zelf noemt, zodat iedereen in het team dezelfde gebruikt. Editora leest ze uit de instellingen van het project of uit de bestanden die [jkit](https://jkit-project.dev/) leest: `jkit.toml`, `.sdkmanrc`, `.tool-versions` en `.java-version`.

**Tools ▸ Java-toolchain** stelt de JDK, Maven, Gradle, sbt en GraalVM van het project in. Met jkit geïnstalleerd kan het ze ook installeren, synchroniseren, upgraden en verwijderen.

**Standaard aan.** Zet een tool uit in **Instellingen → Build-tools**. Zie de [handleiding Build-tools](/docs/build-tools/).
