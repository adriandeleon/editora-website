---
title: "Trechos"
summary: "Digite um prefixo curto, aperte <kbd>Tab</kbd> e preencha as lacunas. Modelos no estilo do VS Code e do TextMate, incluídos para 35 linguagens."
description: "Trechos no estilo do VS Code e do TextMate com tab stops, espelhos, opções e variáveis, incluídos para 35 linguagens, mais os seus próprios nas Configurações."
alt: "O seletor Inserir trecho listando trechos Java como main, class, record, enum e method"
source: "8bbeb2e57d01"
---

Código repetitivo fica a poucas teclas: digite um gatilho curto como `fori` ou `main`, aperte **Tab** e preencha as lacunas que o trecho deixa para você.

## Use um trecho

- **Expanda** um gatilho com **Tab**, ou escolha um pelo nome em **Trecho: Inserir…** (`C-c i` no mapa de teclas do Emacs, `Ctrl+J` no mapa de teclas do IntelliJ, `Cmd+J` no macOS).
- **Preencha os campos.** Os marcadores vêm selecionados para você digitar por cima, **Tab** e **Shift+Tab** passam de um campo a outro, e campos repetidos se atualizam juntos.
- **Escolha de uma lista** quando um campo oferece opções, e termine na posição final do cursor quando acabar.
- **Saiba onde está.** Os campos ficam contornados, e a barra de status mostra "Trecho 2/3".

## Expande só onde você quer

- **Não em comentários nem strings**, e não num nome de membro depois de um `.`, então ali o Tab indenta ou completa como de costume.
- **Não no meio de uma frase.** Em Markdown e texto simples, um gatilho que parece palavra só expande sozinho na linha; o popup de conclusão continua oferecendo-o.
- **À frente de outras sugestões.** Um gatilho digitado por inteiro ganha de uma sugestão inline do dicionário ou da IA, e encabeça a lista de conclusão do servidor de linguagem.

## O que vem incluído

Há trechos para 35 linguagens, mais um conjunto para qualquer arquivo. Eles usam as convenções de cada linguagem: os trechos de shell escrevem testes `[ ]` sob `sh` ou `dash` e `[[ ]]` sob bash, e o conjunto Java cobre declarações com o nome do arquivo, loggers, streams, text blocks e testes JUnit 5.

## Seus próprios trechos

- **Adicione ou altere trechos** para qualquer linguagem em **Configurações → Trechos**, ou em `~/.editora/snippets/<language>.json`. Seu trecho substitui um incluído que tenha o mesmo gatilho.
- **Desative** um trecho incluído que você nunca quer.

Veja o [guia de trechos](/docs/snippets-templates/#snippets).
