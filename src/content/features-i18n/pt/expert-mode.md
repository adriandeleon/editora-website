---
title: "Modo Expert"
summary: "Um modo de foco mais leve que o Zen: a barra de menus, a barra de ferramentas, as abas, a trilha de navegação e as faixas de ferramentas somem, enquanto os números de linha, o minimapa e a barra de status ficam."
description: "Um modo de foco mais leve: a barra de menus, a barra de ferramentas, as abas, a trilha de navegação e as faixas somem; números de linha, minimapa e barra de status ficam."
alt: "Modo Expert: um arquivo Java só com os números de linha, o minimapa e a barra de status em volta, e o botão E que sai do modo"
source: "de3f0b061651"
---

O modo Expert remove os elementos da janela em volta do editor e mantém o próprio editor completo. A [barra de menus](/features/menu-bar/), a barra de ferramentas, a barra de abas, a trilha de navegação, as faixas das janelas de ferramentas e as guias de espaços em branco ficam ocultas; onde os menus dividem a barra de título, o título e os botões da janela ficam. Os números de linha, o minimapa, as réguas, as guias de indentação, o destaque da linha atual e a barra de status ficam.

Ele serve para quem comanda o editor pelo teclado e quer o espaço de volta sem perder a orientação no arquivo. Nada é desligado, então servidores de linguagem, Git e todos os comandos continuam funcionando.

- Alterne-o com `C-c C-e` no mapa de teclas Emacs, com **Exibir: alternar modo Expert** na paleta, em **Configurações → Interface → Modos**, ou comece nele com a opção `--expert`.
- Um pequeno botão flutuante **E** no canto o desativa de novo.
- Ele se aplica a uma janela e nunca muda suas configurações salvas.
- O modo Expert e o [modo Zen](/features/zen-mode/) são mutuamente exclusivos: ativar um desativa o outro.

As outras três formas de usar o editor são o [modo Zen](/features/zen-mode/), o [modo de interface simples](/features/simple-ui-mode/) e a [IDE completa](/features/full-ide/).

Veja o [guia de modos de foco](/docs/workspace-layout/#focus-modes).
