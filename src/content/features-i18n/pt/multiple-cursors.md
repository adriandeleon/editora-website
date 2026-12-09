---
title: "Múltiplos cursores"
summary: "Adicione um cursor na próxima ocorrência, acima/abaixo, em todas as ocorrências ou no fim de cada linha selecionada, divida uma seleção em linhas, ou arraste com <kbd>Alt</kbd> uma seleção de coluna/bloco para editar vários lugares de uma vez."
description: "Adicione cursores na próxima ou em todas as ocorrências, acima ou abaixo, ou no fim das linhas, divida uma seleção em linhas ou arraste com Alt uma seleção de coluna."
alt: "Cinco cursores numa coluna de linhas Java, com a mesma palavra digitada em cada um"
source: "e4f81e44b9f5"
---

Altere dez lugares de uma vez em vez de fazer a mesma edição dez vezes. Coloque um cursor em cada lugar onde a edição deve ir, digite uma vez e a edição acontece em todos os cursores; `Esc` volta a um só.

## Adicione cursores

- **Arrastar com Alt** desenha uma seleção de coluna ou de bloco com um cursor em cada linha, em todos os mapas de teclas.
- **Editar: adicionar cursor na próxima ocorrência** adiciona um cursor na próxima ocorrência da seleção.
- **Editar: adicionar cursor acima** e **Editar: adicionar cursor abaixo** empilham cursores nas linhas vizinhas.
- **Editar: Selecionar todas as ocorrências** coloca um cursor em cada ocorrência da seleção, ou da palavra sob o cursor.
- **Alt+Enter na barra de busca** coloca um cursor em cada ocorrência, então as opções de maiúsculas, regex e palavra inteira da busca decidem quem ganha um.
- **Editar: adicionar cursores no fim das linhas** coloca um cursor no fim de cada linha selecionada.
- **Editar: dividir a seleção em linhas** transforma uma seleção numa seleção por linha que ela abrange.

## Ajuste o conjunto

- **Editar: pular ocorrência** leva a seleção mais recente para a próxima ocorrência em vez de adicionar outra.
- **Editar: remover o último cursor adicionado** desfaz o cursor mais recente, um de cada vez.

## Edite em todos os cursores

- **Digitação, Tab e Shift+Tab** acontecem em todos os cursores, e os [comandos de linha](/features/line-and-text-tools/) rodam em cada um como um único passo de desfazer.
- **O movimento se espalha**: as setas e `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` e `M-b` movem todos os cursores. Movimentos por página e pelo documento movem só o cursor principal.

No mapa de teclas do Emacs, os comandos de cursor estão na paleta. Os mapas de teclas do VS Code, Sublime Text e IntelliJ IDEA os associam como esses editores fazem, como `Ctrl+D` para a próxima ocorrência no VS Code e no Sublime Text (`Cmd+D` no macOS); veja os [atalhos de teclado](/keybindings/).

**Ativado por padrão.** Desative em **Configurações → Editor**. Veja o [guia de edição](/docs/editing/#multiple-cursors).
