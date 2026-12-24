---
title: "Herramientas de compilación"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, Clojure CLI, Leiningen y Babashka tienen cada uno una ventana de herramientas de tareas y una consola en directo."
description: "Ventanas de herramientas de tareas y consolas con salida en directo para Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, Clojure CLI, Leiningen y Babashka."
alt: "Un pom.xml junto a la ventana de herramientas Maven, que lista sus fases del ciclo de vida y sus perfiles"
source: "a9bea32cb289"
---

Ejecuta las compilaciones de un proyecto sin memorizar sus comandos. Cada herramienta de compilación que Editora encuentra tiene una **ventana de herramientas de tareas**: un árbol con sus goals, scripts o targets, donde un doble clic o Intro ejecuta uno y la salida se muestra en directo en la consola de esa herramienta. La franja de la ventana de herramientas aparece en cuanto se encuentra el archivo indicador de la herramienta, y la lista se carga al instante, sin conexión.

La minibarra de herramientas tiene **Ejecutar**, **Recargar**, **Detener** y **Ejecutar personalizado…**, y las acciones de cada herramienta están en la paleta como una ventana emergente con búsqueda, como **Maven: Mostrar acciones**.

## Qué lista cada herramienta

- **Maven** (`pom.xml`): las fases del ciclo de vida, los perfiles del pom como casillas y los goals de cada plugin. Da preferencia a `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): las tareas habituales, más **Cargar todas las tareas…**. Da preferencia a `./gradlew`.
- **npm** (`package.json`, la ventana de herramientas **Scripts del paquete**): todos los scripts, más `install` y `ci`, ejecutados con el npm, pnpm, yarn o bun del propio proyecto.
- **Cargo** (`Cargo.toml`): los subcomandos estándar, cada `[[bin]]` y `[[example]]`, y un conmutador `--release`.
- **Go** (`go.mod`): los subcomandos estándar sobre todo el módulo.
- **sbt** (`build.sbt`): las tareas habituales, más **Cargar todas las tareas…** con las de cada subproyecto.
- **Mill** (`build.mill`, `build.sc`): la compilación y las pruebas de cada módulo, más **Cargar todas las tareas…**. Da preferencia a `./mill`.
- **Scala CLI** (`project.scala`): sus comandos sobre la carpeta del proyecto.
- **Clojure CLI** (`deps.edn`): los alias que ejecutan algo, como `-M:test` o `-X:build`, más el árbol de dependencias y el classpath.
- **Leiningen** (`project.clj`): las tareas habituales de `lein`, como `run`, `test` y `uberjar`.
- **Babashka** (`bb.edn`): una entrada por tarea.

Si falta un gestor de paquetes, se indica cómo conseguirlo, y un script de npm que falla sin `node_modules` sugiere instalar primero.

## El JDK, Maven y Gradle del proyecto

Un proyecto Java se compila, se ejecuta, se depura y se analiza con las versiones que indica, así que todo el equipo usa las mismas. Editora las lee de los ajustes del proyecto o de los archivos que lee [jkit](https://jkit-project.dev/): `jkit.toml`, `.sdkmanrc`, `.tool-versions` y `.java-version`.

**Herramientas ▸ Toolchain Java** establece el JDK, Maven, Gradle, sbt y GraalVM del proyecto. Con jkit instalado, también los instala, sincroniza, actualiza y elimina.

**Activado de forma predeterminada.** Desactiva cualquier herramienta en **Ajustes → Herramientas de compilación**. Consulta la [guía de herramientas de compilación](/docs/build-tools/).
