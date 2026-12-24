---
title: "Build-Werkzeuge"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, die Clojure CLI, Leiningen und Babashka bekommen je ein Aufgaben-Werkzeugfenster und eine Konsole mit Live-Ausgabe."
description: "Aufgabenfenster und Konsolen mit Live-Ausgabe für Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, die Clojure CLI, Leiningen und Babashka."
alt: "Eine pom.xml neben dem Werkzeugfenster Maven mit seinen Lebenszyklus-Phasen und Profilen"
source: "a9bea32cb289"
---

Führen Sie die Builds eines Projekts aus, ohne sich seine Befehle merken zu müssen. Jedes Build-Werkzeug, das Editora findet, bekommt ein **Aufgaben-Werkzeugfenster**: einen Baum seiner Goals, Skripte oder Targets, in dem ein Doppelklick oder Enter einen Eintrag ausführt und die Ausgabe live in die Konsole des Werkzeugs läuft. Die Leiste des Fensters erscheint, sobald die Markerdatei des Werkzeugs gefunden ist, und die Liste lädt sofort, auch offline.

Die Mini-Symbolleiste hat **Ausführen**, **Neu laden**, **Stoppen** und **Benutzerdefiniert ausführen…**, und die Aktionen jedes Werkzeugs stehen in der Befehlspalette als durchsuchbares Popup bereit, etwa **Maven: Aktionen anzeigen**.

## Was jedes Werkzeug auflistet

- **Maven** (`pom.xml`): Lebenszyklus-Phasen, die Profile der POM als Kontrollkästchen und die Goals jedes Plug-ins. Es bevorzugt `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): die gängigen Tasks plus **Alle Aufgaben laden…**. Es bevorzugt `./gradlew`.
- **npm** (`package.json`, das Fenster **Paket-Skripte**): jedes Skript plus `install` und `ci`, ausgeführt mit dem projekteigenen npm, pnpm, yarn oder bun.
- **Cargo** (`Cargo.toml`): die Standard-Unterbefehle, jedes `[[bin]]` und `[[example]]` sowie ein `--release`-Schalter.
- **Go** (`go.mod`): die Standard-Unterbefehle über das ganze Modul.
- **sbt** (`build.sbt`): die gängigen Tasks plus **Alle Aufgaben laden…** mit denen jedes Unterprojekts.
- **Mill** (`build.mill`, `build.sc`): Compile und Test jedes Moduls plus **Alle Aufgaben laden…**. Es bevorzugt `./mill`.
- **Scala CLI** (`project.scala`): seine Befehle über den Projektordner.
- **Clojure CLI** (`deps.edn`): die Aliase, die etwas ausführen, etwa `-M:test` oder `-X:build`, dazu der Abhängigkeitsbaum und der Classpath.
- **Leiningen** (`project.clj`): die gängigen `lein`-Tasks, etwa `run`, `test` und `uberjar`.
- **Babashka** (`bb.edn`): ein Eintrag pro Task.

Fehlt ein Paketmanager, wird angezeigt, wie Sie ihn bekommen, und ein fehlgeschlagenes npm-Skript ohne `node_modules` schlägt vor, zuerst zu installieren.

## JDK, Maven und Gradle des Projekts

Ein Java-Projekt wird mit den Versionen gebaut, ausgeführt, debuggt und analysiert, die es angibt, sodass alle im Team dieselben verwenden. Editora liest sie aus den Projekteinstellungen oder aus den Dateien, die [jkit](https://jkit-project.dev/) liest: `jkit.toml`, `.sdkmanrc`, `.tool-versions` und `.java-version`.

**Werkzeuge ▸ Java-Toolchain** legt JDK, Maven, Gradle, sbt und GraalVM des Projekts fest. Ist jkit installiert, werden sie damit auch installiert, synchronisiert, aktualisiert und entfernt.

**Standardmäßig an.** Schalten Sie einzelne Werkzeuge unter **Einstellungen → Build-Werkzeuge** aus. Siehe den [Leitfaden zu Build-Werkzeugen](/docs/build-tools/).
