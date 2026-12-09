---
title: "Realce de sintaxe"
summary: "Gramáticas TextMate para dezenas de linguagens, de Java, Python, Rust e Go a Astro, SQL e Markdown, com cores por par de parênteses e detecção da linguagem pelo shebang."
description: "Realce preciso para dezenas de linguagens que nunca faz a digitação esperar, com a linguagem detectada pelo shebang ou pela modeline, e cores por par de parênteses."
alt: "Uma classe Java no tema Editora Light, com palavras-chave, tipos, strings e comentários em cores próprias"
source: "b256002271b7"
---

Cores precisas deixam o código mais rápido de ler e os erros mais fáceis de achar. O Editora realça dezenas de linguagens com gramáticas TextMate, o formato que o VS Code e o Sublime Text usam, e mantém o realce em dia a cada tecla sem atrasar sua digitação.

## A linguagem certa para cada arquivo

- **Dezenas de linguagens**: Java, Python, Rust, Go, C e C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown e muitas outras, além de formatos de configuração como YAML, TOML, INI e Dockerfile.
- **Arquivos mistos** realçam cada parte na sua linguagem: o frontmatter, o HTML e o CSS do Astro usam a gramática oficial do Astro.
- **Um arquivo sem um nome revelador** pega sua linguagem de um shebang como `#!/usr/bin/env bash` ou de uma modeline do vim ou do Emacs.
- **O seletor de linguagem da barra de status** a define manualmente, e o servidor de linguagem, o Executar e o ícone da aba acompanham.
- **Nomes de arquivo conhecidos** abrem na linguagem certa sem extensão, como `.bashrc`, `.envrc`, `requirements.txt` e os arquivos `BUILD` do Bazel.

## Correto e rápido

- **Com estado**: o estado da gramática passa de uma linha para a outra, então comentários de bloco, heredocs e strings de várias linhas ficam com as cores certas.
- **Incremental**: uma edição retokeniza só a partir da linha alterada, em segundo plano, então um arquivo grande continua responsivo.
- **Com tema**: as cores dos tokens seguem o tema do editor que você escolher.

## Cores por par de parênteses

Cada `()`, `[]` e `{}` é tingido conforme a profundidade do aninhamento, então "quão fundo eu estou?" se lê sem contar. O realce do parêntese correspondente responde "onde *este* fecha?", e os dois se combinam no mesmo caractere. Parênteses dentro de strings e comentários são ignorados, então um `{` perdido numa string não muda a cor de todos os parênteses abaixo dele.

**Ativado por padrão.** Desative as cores por par de parênteses em **Configurações → Editor**. Veja o [guia de linguagens](/docs/languages/#syntax-highlighting).
