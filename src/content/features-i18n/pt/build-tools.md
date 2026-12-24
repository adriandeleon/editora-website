---
title: "Ferramentas de compilação"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, o Clojure CLI, Leiningen e Babashka têm cada um uma janela de tarefas e um console com saída em tempo real."
description: "Janelas de tarefas e consoles com saída em tempo real para Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, o Clojure CLI, Leiningen e Babashka."
alt: "Um pom.xml ao lado da janela Maven, que lista suas fases do ciclo de vida e seus perfis"
source: "a9bea32cb289"
---

Execute os builds de um projeto sem decorar os comandos dele. Cada ferramenta de compilação que o Editora encontra ganha uma **janela de tarefas**: uma árvore com seus goals, scripts ou targets, onde um clique duplo ou Enter executa um deles e a saída aparece em tempo real no console dessa ferramenta. A faixa da janela aparece assim que o arquivo marcador da ferramenta é encontrado, e a lista carrega na hora, offline.

A minibarra de ferramentas tem **Executar**, **Recarregar**, **Parar** e **Executar personalizado…**, e as ações de cada ferramenta ficam na paleta como um popup pesquisável, por exemplo **Maven: mostrar ações**.

## O que cada ferramenta lista

- **Maven** (`pom.xml`): as fases do ciclo de vida, os perfis do pom como caixas de seleção e os goals de cada plugin. Dá preferência a `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`): as tarefas comuns, mais **Carregar todas as tarefas…**. Dá preferência a `./gradlew`.
- **npm** (`package.json`, a janela **Scripts do pacote**): todos os scripts, mais `install` e `ci`, executados com o npm, pnpm, yarn ou bun do próprio projeto.
- **Cargo** (`Cargo.toml`): os subcomandos padrão, cada `[[bin]]` e `[[example]]`, e uma opção `--release`.
- **Go** (`go.mod`): os subcomandos padrão sobre o módulo inteiro.
- **sbt** (`build.sbt`): as tarefas comuns, mais **Carregar todas as tarefas…** com as de cada subprojeto.
- **Mill** (`build.mill`, `build.sc`): compile e test de cada módulo, mais **Carregar todas as tarefas…**. Dá preferência a `./mill`.
- **Scala CLI** (`project.scala`): seus comandos sobre a pasta do projeto.
- **Clojure CLI** (`deps.edn`): os aliases que executam algo, como `-M:test` ou `-X:build`, mais a árvore de dependências e o classpath.
- **Leiningen** (`project.clj`): as tarefas comuns do `lein`, como `run`, `test` e `uberjar`.
- **Babashka** (`bb.edn`): uma entrada por tarefa.

Quando falta um gerenciador de pacotes, o Editora diz como obtê-lo, e um script npm que falha sem `node_modules` sugere instalar primeiro.

## O JDK, o Maven e o Gradle do projeto

Um projeto Java é compilado, executado, depurado e analisado nas versões que ele indica, então todos na equipe usam as mesmas. O Editora as lê das configurações do projeto ou dos arquivos que o [jkit](https://jkit-project.dev/) lê: `jkit.toml`, `.sdkmanrc`, `.tool-versions` e `.java-version`.

**Ferramentas ▸ Toolchain Java** define o JDK, o Maven, o Gradle, o sbt e o GraalVM do projeto. Com o jkit instalado, ele também os instala, sincroniza, atualiza e remove.

**Ativado por padrão.** Desative qualquer ferramenta em **Configurações → Ferramentas de compilação**. Veja o [guia de ferramentas de compilação](/docs/build-tools/).
