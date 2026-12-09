---
title: "Strumenti di build"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, la Clojure CLI, Leiningen e Babashka hanno ciascuno una finestra strumenti delle attività e una console in streaming."
description: "Finestre delle attività e console in streaming per Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, la Clojure CLI, Leiningen e Babashka."
alt: "Un pom.xml accanto alla finestra strumenti Maven, che elenca le sue fasi del ciclo di vita e i profili"
source: "a9bea32cb289"
---

Esegui le build di un progetto senza memorizzarne i comandi. Ogni strumento di build che Editora trova ha una **finestra strumenti delle attività**: un albero dei suoi goal, script o target, dove un doppio clic o Invio ne esegue uno e l’output scorre nella console di quello strumento. La barra della finestra compare appena viene trovato il file che identifica lo strumento, e l’elenco si carica all’istante, anche offline.

La mini barra degli strumenti ha **Esegui**, **Ricarica**, **Interrompi** ed **Esegui personalizzato…**, e le azioni di ogni strumento sono nella palette come popup con ricerca, per esempio **Maven: mostra azioni**.

## Cosa elenca ogni strumento

- **Maven** (`pom.xml`): le fasi del ciclo di vita, i profili del pom come caselle di controllo e i goal di ogni plugin. Preferisce `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): le attività comuni, più **Carica tutte le attività…**. Preferisce `./gradlew`.
- **npm** (`package.json`, la finestra **Script del pacchetto**): ogni script, più `install` e `ci`, eseguiti con l’npm, pnpm, yarn o bun del progetto stesso.
- **Cargo** (`Cargo.toml`): i sottocomandi standard, ogni `[[bin]]` ed `[[example]]`, e un interruttore `--release`.
- **Go** (`go.mod`): i sottocomandi standard sull’intero modulo.
- **sbt** (`build.sbt`): le attività comuni, più **Carica tutte le attività…** con quelle di ogni sottoprogetto.
- **Mill** (`build.mill`, `build.sc`): compilazione e test di ogni modulo, più **Carica tutte le attività…**. Preferisce `./mill`.
- **Scala CLI** (`project.scala`): i suoi comandi sulla cartella del progetto.
- **Clojure CLI** (`deps.edn`): gli alias che eseguono qualcosa, come `-M:test` o `-X:build`, più l’albero delle dipendenze e il classpath.
- **Leiningen** (`project.clj`): le attività `lein` comuni, come `run`, `test` e `uberjar`.
- **Babashka** (`bb.edn`): una voce per attività.

Se manca un package manager, viene spiegato come ottenerlo, e uno script npm fallito senza `node_modules` suggerisce di eseguire prima l’installazione.

## JDK, Maven e Gradle del progetto

Un progetto Java viene compilato, eseguito, sottoposto a debug e analizzato con le versioni che indica, così tutto il team usa le stesse. Editora le legge dalle impostazioni del progetto o dai file che legge [jkit](https://jkit-project.dev/): `jkit.toml`, `.sdkmanrc`, `.tool-versions` e `.java-version`.

**Strumenti ▸ Toolchain Java** imposta JDK, Maven, Gradle, sbt e GraalVM del progetto. Con jkit installato, li installa, sincronizza, aggiorna e rimuove anche.

**Attivi per impostazione predefinita.** Disattiva qualsiasi strumento in **Impostazioni → Strumenti di build**. Consulta la [guida agli strumenti di build](/docs/build-tools/).
