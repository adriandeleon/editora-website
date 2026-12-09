---
title: "Indentação inteligente"
summary: "<kbd>Enter</kbd> põe a próxima linha onde a linguagem espera, os fechamentos se alinham com suas aberturas e o Backspace apaga uma indentação de uma vez."
description: "Indentação por linguagem ao apertar Enter e ao digitar um fechamento, indentação suspensa PEP 8 para Python e um Backspace que apaga a indentação de uma vez."
alt: "Um arquivo Python em que a nova linha abaixo de uma instrução for é indentada automaticamente"
source: "f102d5a86747"
---

Você gasta menos tempo corrigindo espaços: cada nova linha começa na profundidade certa para a linguagem que você está escrevendo, e o Backspace tira uma indentação de uma só vez.

- **Enter mantém a indentação** da linha atual, e acrescenta um nível depois de uma abertura de bloco como `{`, um `:` no fim da linha em Python ou YAML, `do` ou `then` em shell, ou uma tag aberta.
- **Pares viram um bloco.** Enter entre `{` e `}` põe o cursor numa linha indentada com o fechamento na linha de baixo.
- **Fechamentos se alinham.** Digitar `)`, `]`, `}` ou uma palavra-chave de fechamento como `end`, `fi` ou `done` leva a linha de volta à sua abertura.

## Em cada linguagem

- **Python** segue a PEP 8: `else`, `except` e `finally` se alinham com seu `if` ou `try`, Enter depois de `return` ou `pass` recua um nível, e um parêntese aberto gera uma indentação suspensa. **Tab** dá a uma linha a indentação que o Enter daria.
- **Scripts de shell** indentam como o shfmt os organiza: corpos de `case` são indentados, `fi`, `done` e `esac` se alinham, e a palavra de fechamento de um here-document fica na margem para o bash continuar encontrando-a.
- **Linguagens com chaves** como Java, JavaScript e TypeScript indentam o corpo de um `case`, a instrução única sob um `if` sem chaves, o próximo argumento de uma chamada aberta e uma cadeia de chamadas com `.`. Enter dentro de `/** … */` continua o comentário com ` * `.

## Backspace e estilo de indentação

- **Backspace inteligente** apaga toda a indentação de uma linha de uma vez e, numa linha em branco indentada automaticamente, volta para o fim da linha de cima. Em Python e YAML, onde a indentação é sintaxe, ele remove um nível por vez.
- **Tabs ou espaços** são lidos do arquivo. Um arquivo Python que os mistura do jeito que o Python rejeita mostra "recuo misto" na barra de status.

Veja o [guia de edição](/docs/editing/#auto-indent).
