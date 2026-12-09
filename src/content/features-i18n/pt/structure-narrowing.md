---
title: "Restrição pela Estrutura"
summary: "Percorra um arquivo uma função por vez: um botão na janela de ferramentas Estrutura restringe o editor ao símbolo em que você clica, e um clique no próximo leva até ele."
description: "Leia um arquivo uma declaração por vez: a janela Estrutura restringe o editor ao símbolo escolhido, como no Emacs, com um aviso e o botão Alargar."
alt: "Um método Java restringido: um aviso âmbar diz que as linhas 39 a 62 de 74 estão ao alcance, com Alargar, e a janela Estrutura ao lado"
source: "30e05b352bf9"
---

Um arquivo longo é mais fácil de ler uma função por vez. Ative a restrição na janela de ferramentas **Estrutura**, e cada símbolo que você escolhe ocupa o editor sozinho, com o resto do arquivo fora do caminho até você alargar.

## Percorra um arquivo

- **O botão**: **Restringir ao bloco**, no fim da linha de ordenação da janela Estrutura, restringe o editor ao bloco do símbolo escolhido.
- **Próximo símbolo**: com o botão ativado, um clique ou Enter em outro símbolo restringe a ele em vez de só rolar até lá.
- **Markdown** restringe um título à sua seção.
- **Pelo teclado**: `f` alterna o botão enquanto o sumário tem o foco, e **Estrutura: Alternar restrição ao bloco** aceita uma tecla em qualquer mapa de teclas.
- **Pelo [Mapa do projeto](/features/project-map/)**: o botão **Abrir** de um cartão de declaração abre o arquivo restringido àquela declaração.

## O que a restrição significa

- **Restrição de verdade, como no Emacs**: busca, substituição, macros e Selecionar tudo veem só a região, e salvar continua gravando o arquivo inteiro.
- **Você sempre sabe**: um aviso âmbar indica as linhas exibidas, como *Restringido às linhas 32–36 de 81*, com um botão **Alargar**.
- **Os números de linha do próprio arquivo** continuam na margem, na barra de status e no sumário, e o sumário esmaece as linhas fora da região.
- **Alargue como quiser** para terminar: pelo aviso, pelo selo na barra de status ou com `C-x n w` no mapa de teclas do Emacs. Os atalhos `C-x n` da [herança do Emacs](/features/emacs-heritage/) também restringem.
- **Enquanto restringido**, os recursos do servidor de linguagem ficam em pausa, e marcadores, notas e breakpoints não são salvos até você alargar.

Veja o [guia do modelo de edição do Emacs](/docs/editing/#the-emacs-editing-model).
