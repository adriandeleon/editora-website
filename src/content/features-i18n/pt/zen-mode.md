---
title: "Modo Zen"
summary: "Oculta todas as barras, os números de linha e o minimapa, deixando só o texto. Tudo o que você ativou continua funcionando."
description: "O modo Zen oculta todas as barras, os números de linha e o minimapa, deixando só o texto, enquanto todos os recursos e atalhos continuam funcionando."
alt: "Modo Zen: um arquivo Java sem menus, abas, barras de ferramentas nem barra de status em volta"
source: "a5de59ba5161"
---

O modo Zen deixa só o texto do arquivo. Ele oculta a barra de menus, a barra de ferramentas, a barra de abas, a trilha de navegação, as faixas de janelas de ferramentas e a barra de status, junto com os números de linha, o minimapa, as réguas e as guias de recuo. Os marcadores de dobra continuam na margem.

Nada é desligado. Os servidores de linguagem, o Git e todos os comandos e atalhos continuam funcionando, então a paleta (`M-x` no mapa de teclas do Emacs) e seus atalhos ainda alcançam tudo enquanto a interface está oculta.

- Alterne com `C-c z` no mapa de teclas do Emacs, com **Exibir: Alternar modo Zen** na paleta, em **Configurações → Interface → Modos**, ou comece nele com a opção `--zen`.
- Um pequeno botão flutuante **Z** no canto o desliga de novo.
- Ele vale para uma janela e nunca altera suas configurações salvas, então a interface volta como você a deixou.
- O modo Zen e o [modo Expert](/features/expert-mode/) são mutuamente exclusivos: ativar um desativa o outro.

As outras três formas de usar o editor são o [modo Expert](/features/expert-mode/), o [modo de interface simples](/features/simple-ui-mode/) e o [IDE completo](/features/full-ide/).

Veja o [guia de modos de foco](/docs/workspace-layout/#focus-modes).
