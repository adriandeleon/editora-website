---
title: "Configurações de execução"
summary: "Salve como uma classe principal, um script, um programa, um alvo do make ou um script npm é iniciado, com argumentos, ambiente e um passo antes da execução, depois execute ou depure pela barra de ferramentas e compartilhe com o projeto."
description: "Salve como uma classe principal, um script, um alvo do make ou um script npm é executado, com argumentos, ambiente e um passo prévio, e compartilhe no projeto."
alt: "Uma configuração de execução de script Python: script, interpretador, argumentos, pasta de trabalho, console e Executar em"
source: "3f163e396522"
---

---
---
Uma configuração de execução salva como algo é iniciado, então você a escolhe na barra de ferramentas e aperta **Executar** ou **Depurar** em vez de redigitar argumentos. A escolha é lembrada entre reinícios, e uma configuração pode ser compartilhada com o projeto.

## O que uma configuração guarda

- **O que iniciar**: uma classe principal, um script, um programa, um alvo do make ou um script npm.
- **Argumentos e ambiente**: argumentos do programa e da VM, e variáveis de ambiente, em que `$NAME` é expandido e `@.env` carrega um arquivo `.env`.
- **Runtime**: um JDK para esta configuração, ou o interpretador de um script e suas opções.
- **Pasta de trabalho**, relativa à raiz do projeto.
- **Executar em**: esta máquina, ou uma das [implantações](/features/deployments/) do projeto.

## Tipos

Escolha um **Tipo** em **Executar: Editar configurações de execução…**:

- uma **classe principal Java**, encontrada pelo servidor de linguagem ou pelo seu build Maven ou Gradle
- um **script Python** ou **módulo Python** (`python -m`)
- um **script Node.js**, ou um **script npm** nomeado, executado com o gerenciador de pacotes do projeto
- um **script de shell**, executado pelo seu shebang
- um script ou programa **Groovy**, **Kotlin**, **Clojure** ou **Scala**, no JDK da configuração
- um programa **C**, **C++**, **Go**, **Rust** ou **Dart**, compilado do mesmo jeito que o Depurar compila
- um **alvo do make**

Todos os tipos, menos shell e make, podem ser depurados, e um [composto](/docs/debugging-sessions/#compounds) inicia várias configurações juntas. Um script Bash é depurado na própria aba dele.

## Rode um passo antes

Uma configuração pode indicar um comando para rodar antes, como um build ou um gerador de código. Um **código de saída diferente de zero interrompe a execução**, então um binário desatualizado nunca roda por acidente. Para Java, o Depurar usa esse passo como seu build.

## Compartilhe com a equipe

**Executar: exportar configurações para o projeto** grava as configurações em `.editora/run-configurations.json`, para versionar junto com as [configurações do projeto](/features/projects/). **Executar: importar configurações do projeto** as mescla de volta **pelo nome**, então importar duas vezes nunca duplica e a edição de um colega atualiza a que você já tem.

## Comodidades

- **Cada configuração é um comando** na paleta, então pode ter seu próprio atalho de teclado.
- **Executar: adicionar uma configuração de execução** preenche o formulário a partir do arquivo aberto: o script, a classe principal e um nome.
- **O formulário mostra só os campos** que o tipo escolhido usa, e **Procurar…** escolhe o script, a classe ou o script npm.
- **Uma configuração incompleta abre seu formulário** no campo que ainda falta preencher.
- **O seletor da barra de ferramentas** só aparece num projeto que tem algo para iniciar.

As configurações de execução pertencem a um [projeto](/features/projects/). Fora de um, execute um arquivo pelo ▶ na margem (veja [Executar arquivos](/features/run-files/)).

Veja o [guia de execução de programas](/docs/run-debug/#run-configurations).
