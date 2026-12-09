---
title: "Narzędzia budowania"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, Clojure CLI, Leiningen i Babashka mają każde własne okno narzędzi z zadaniami i konsolę z wyjściem na żywo."
description: "Okna zadań i konsole z wyjściem na żywo dla Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, Clojure CLI, Leiningen i Babashka."
alt: "Plik pom.xml obok okna narzędzi Maven z listą faz cyklu życia i profili"
source: "a9bea32cb289"
---

Uruchamiaj budowanie projektu bez zapamiętywania jego poleceń. Każde narzędzie budowania, które Editora znajdzie, dostaje **okno narzędzi z zadaniami**: drzewo celów, skryptów lub zadań, w którym dwuklik lub Enter uruchamia wybraną pozycję, a wyjście płynie na żywo do konsoli tego narzędzia. Pasek okna pojawia się, gdy tylko zostanie znaleziony plik znacznikowy narzędzia, a lista wczytuje się od razu, bez sieci.

Mini pasek narzędzi ma **Uruchom**, **Wczytaj ponownie**, **Zatrzymaj** i **Uruchom własne…**, a akcje każdego narzędzia są w palecie jako przeszukiwane okienko, na przykład **Maven: Pokaż akcje**.

## Co pokazuje każde narzędzie

- **Maven** (`pom.xml`): fazy cyklu życia, profile z pom jako pola wyboru i cele każdej wtyczki. Woli `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): typowe zadania oraz **Wczytaj wszystkie zadania…**. Woli `./gradlew`.
- **npm** (`package.json`, okno **Skrypty pakietu**): każdy skrypt oraz `install` i `ci`, uruchamiane własnym npm, pnpm, yarn lub bun projektu.
- **Cargo** (`Cargo.toml`): standardowe podpolecenia, każdy `[[bin]]` i `[[example]]` oraz przełącznik `--release`.
- **Go** (`go.mod`): standardowe podpolecenia dla całego modułu.
- **sbt** (`build.sbt`): typowe zadania oraz **Wczytaj wszystkie zadania…** z zadaniami każdego podprojektu.
- **Mill** (`build.mill`, `build.sc`): kompilacja i testy każdego modułu oraz **Wczytaj wszystkie zadania…**. Woli `./mill`.
- **Scala CLI** (`project.scala`): jego polecenia dla folderu projektu.
- **Clojure CLI** (`deps.edn`): aliasy, które coś uruchamiają, takie jak `-M:test` czy `-X:build`, a także drzewo zależności i classpath.
- **Leiningen** (`project.clj`): typowe zadania `lein`, takie jak `run`, `test` i `uberjar`.
- **Babashka** (`bb.edn`): jedna pozycja na zadanie.

Brak menedżera pakietów kończy się wskazówką, jak go zdobyć, a nieudany skrypt npm bez `node_modules` podpowiada, by najpierw wykonać instalację.

## JDK, Maven i Gradle projektu

Projekt w Javie jest budowany, uruchamiany, debugowany i analizowany na wersjach, które sam wskazuje, więc cały zespół używa tych samych. Editora odczytuje je z ustawień projektu albo z plików, które czyta [jkit](https://jkit-project.dev/): `jkit.toml`, `.sdkmanrc`, `.tool-versions` i `.java-version`.

**Narzędzia ▸ Toolchain Javy** ustawia JDK, Maven, Gradle, sbt i GraalVM projektu. Z zainstalowanym jkit także je instaluje, synchronizuje, aktualizuje i usuwa.

**Domyślnie włączone.** Każde narzędzie wyłączysz w **Ustawienia → Narzędzia budowania**. Zobacz [przewodnik po narzędziach budowania](/docs/build-tools/).
