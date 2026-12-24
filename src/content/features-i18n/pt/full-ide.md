---
title: "IDE completa"
summary: "O layout padrão: barra de menus, barra de ferramentas, abas, janelas de ferramentas, margem, minimapa e barra de status, com todos os recursos disponíveis."
description: "O layout padrão do Editora: barra de menus, barra de ferramentas, abas, janelas de ferramentas, margem, minimapa e barra de status, com todos os recursos disponíveis."
alt: "A IDE completa: um arquivo Java com a árvore Projeto à direita e a janela Histórico do Git abaixo, com o grafo de commits encabeçado por v0.29.0 em master"
source: "ed9313d292e7"
---

A IDE completa é o layout com que o Editora inicia. Nada fica oculto: a barra de menus, a barra de ferramentas, a barra de abas, a trilha de navegação, a margem, o minimapa e a barra de status estão todos na tela, e janelas de ferramentas como Projeto, Histórico do Git, TODO e Saída ficam acopladas em volta do editor.

Alguns recursos funcionam assim que você abre uma pasta, e outros esperam pela sua ferramenta ou até você confiar na pasta:

- **Disponíveis desde o início:** [ferramentas de compilação](/features/build-tools/), [visualizações](/features/previews/), [projetos](/features/projects/) e o [Histórico local](/features/local-file-history/).
- **Depois que a ferramenta deles está instalada:** [Git](/features/git/) e [GitHub](/features/github/), que usam `git` e `gh`, [servidores de linguagem](/features/lsp/) e [depuração](/features/debugging/). Um arquivo cujo servidor está faltando oferece instalá-lo, e servidores que executariam o build de um projeto esperam até você confiar na pasta.

Cada parte da interface pode ser mostrada ou ocultada separadamente pelo menu **Ver** ou em **Configurações → Interface**. Para mudar a janela inteira, use uma das outras três formas de usar o editor: o [modo Zen](/features/zen-mode/) e o [modo Expert](/features/expert-mode/) ocultam partes da interface e deixam todos os recursos funcionando, e o [modo de interface simples](/features/simple-ui-mode/) oculta mais e também desliga os recursos mais pesados.

Veja o [guia dos elementos da janela](/docs/workspace-layout/#window-chrome).
