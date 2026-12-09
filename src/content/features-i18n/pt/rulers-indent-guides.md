---
title: "Réguas e guias de recuo"
summary: "Réguas em quaisquer colunas, com um conjunto próprio por linguagem, e guias discretas em cada nível de indentação, que atravessam linhas em branco."
description: "Réguas de coluna definidas globalmente ou por linguagem, e guias de recuo em cada nível que atravessam linhas em branco e ficam alinhadas em qualquer fonte."
alt: "Um arquivo Rust com réguas nas colunas 60 e 80 e guias de recuo em cada bloco aninhado"
source: "b69830c7c5cb"
---

Veja num relance o seu limite de comprimento de linha e a qual bloco uma linha pertence, em qualquer arquivo, fonte ou tamanho de tabulação.

## Réguas

- **Quaisquer colunas.** Uma régua na coluna 80 por padrão, ou quantas você quiser, como `80, 120`, definidas em **Configurações → Editor → Exibição** ou com **Editor: Definir réguas…**.
- **Por linguagem.** Dê a um tipo de arquivo suas próprias colunas, como `java: 100; python: 79, 88`, com **Editor: Definir réguas para esta linguagem…**. Uma linguagem sem colunas não mostra réguas.
- **Pelo projeto.** Um `max_line_length` do [`.editorconfig`](/features/editorconfig/) substitui a primeira régua, e `off` oculta todas.

## Guias de recuo

- **Uma linha em cada nível** de indentação, para seguir blocos aninhados com facilidade. As guias atravessam as linhas em branco dentro de um bloco, seguem as cores do tema e pulam as linhas dobradas.
- **Sempre nas suas colunas**, medidas a partir do texto já disposto, então continuam alinhadas com tabs de qualquer largura, numa fonte proporcional e quando os números de linha ficam mais largos.
- **Baratas em qualquer tamanho.** O custo delas depende das linhas na tela, não do tamanho do arquivo.

Ambas se ocultam no [modo Zen](/features/zen-mode/) e no [modo de interface simples](/features/simple-ui-mode/), e continuam no [modo Expert](/features/expert-mode/). Mostre ou oculte com **Exibir: Alternar réguas** e **Exibir: Alternar guias de recuo**.

**Ativado por padrão.** Desative em **Configurações → Editor → Exibição**. Veja o [guia de réguas e guias de recuo](/docs/configuration/#rulers-and-indent-guides).
