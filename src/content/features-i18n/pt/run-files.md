---
title: "Executar arquivos e classes principais"
summary: "Execute o arquivo que você está vendo por um ▶ na margem: um script, um programa ou a classe <code>main</code> de um projeto, na maioria das linguagens que o Editora suporta. Saída, entrada e stack traces clicáveis ficam no console Executar."
description: "Execute um arquivo Java, Python, Node.js, shell, Kotlin, Ruby, PHP, Go ou Rust, e muitos outros, por um botão na margem, com entrada e stack traces clicáveis."
alt: "Um script Python com um ▶ na margem e sua saída na janela Executar abaixo"
source: "676aadc310cb"
---

---
---
Um ▶ verde na margem executa o arquivo que você está vendo, sem nada para configurar antes. Ele escolhe o runtime que o projeto pede, como o `.venv`, o `.nvmrc` ou o JDK dele, e funciona com os serviços de linguagem desativados.

## O que o ▶ executa

- **Scripts**: Python, Node.js e TypeScript, shell, Ruby, PHP, Deno, Elixir e PowerShell.
- **Arquivos da JVM**: um programa Java de arquivo único ou compacto, Groovy, Kotlin, Scala e Clojure, cada um pelo seu próprio build quando tem um.
- **Programas compilados**: C, C++, Go, Rust e Dart, compilados do mesmo jeito que o Depurar compila, e depois executados.
- **Testes**: um arquivo de teste roda no seu próprio runner, como pytest, Jest, Vitest, RSpec, PHPUnit ou GoogleTest, com cada teste listado em Resultados dos testes.
- **Aplicações web**: Django, Flask, FastAPI, Rails, PHP e Electron iniciam seu servidor.

A página de cada linguagem em [Linguagens](/docs/languages/) diz exatamente o que o ▶ dela executa.

**Arquivo: Executar** é `C-c r` no mapa de teclas do Emacs e `Ctrl+Shift+B` no mapa de teclas do VS Code (`Cmd+Shift+B` no macOS). **Executar: repetir última** executa de novo o último arquivo com os mesmos argumentos.

## A classe principal de um projeto

Num projeto Maven ou Gradle, um ▶ fica ao lado de cada `public static void main`, e **Executar: Executar classe principal…** escolhe qualquer uma delas. O classpath vem do servidor de linguagem Java, ou da ferramenta de build quando o servidor não está configurado.

## O console Executar

- **Entrada**: o console aceita `stdin`, então programas que leem entrada funcionam, e **Executar: terminar a entrada do programa** a encerra.
- **Stack traces clicáveis**: frames de Java, Python e Node.js, erros de shell e locais do pytest abrem o arquivo naquela linha.
- **Cores e barras de progresso** aparecem como o programa as imprime.
- **Os argumentos do programa** são guardados por arquivo entre execuções.
- **O runtime** sob o qual o programa roda é indicado ao lado do console, como *Python 3.13.5*, lido do programa que rodou.
- **Parar** dá a um programa Python a chance de executar seus blocos `finally` no macOS e no Linux.

## Rastreio, remoto e execuções salvas

- **Executar: executar com rastreio** roda um script de shell com `bash -x`, e cada linha rastreada leva à sua origem.
- Um arquivo numa [pasta remota](/features/remote-sftp/) roda no host dela, com a mesma saída, entrada e Parar.
- Para o que você executa mais de uma vez, salve uma [configuração de execução](/features/run-configurations/).

Veja o [guia de execução de programas](/docs/run-debug/#running-files).
