---
title: "Mapas de teclas do seu jeito"
summary: "Escolha <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> ou <strong>IntelliJ IDEA</strong>, adicione o <strong>modo Vim</strong> por cima de qualquer um deles e reassocie qualquer comando no editor de atalhos (atalhos de várias teclas como <kbd>C-x C-s</kbd> são suportados)."
description: "Cinco mapas de teclas completos (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) trocados na hora, o modo Vim por cima de qualquer um e um editor de atalhos de várias teclas."
alt: "O seletor Mapa de teclas: Selecionar oferecendo Emacs, CUA, Sublime Text, Visual Studio Code e IntelliJ IDEA"
source: "1ceae838cb2b"
---

Traga as teclas que suas mãos conhecem. O Editora vem com cinco mapas de teclas completos, o Emacs por padrão, além de CUA, Sublime Text, VS Code e IntelliJ IDEA, e cada um alcança todos os comandos.

## Escolha um mapa de teclas

- **Troque na hora**: escolha um em **Configurações → Atalhos de teclado** ou com **Mapa de teclas: Selecionar…**, sem reiniciar.
- **Nada fica para trás**: cada mapa de teclas associa os mesmos comandos, então trocar muda as teclas, não o que você pode fazer.
- **Teclas do depurador em todos**: todos os mapas de teclas associam o depurador. CUA e Sublime Text usam as teclas de função do VS Code, em que `F11` entra numa função enquanto um programa está pausado e alterna a tela cheia nos outros casos.
- **Atalhos de código familiares**: o mapa de teclas VS Code mantém os do próprio VS Code, como `Shift+Alt+O` para organizar imports e `Ctrl+Shift+Space` para dicas de parâmetros.
- **macOS**: os mapas de teclas que não são o Emacs usam ⌘ onde a [referência de atalhos](/keybindings/) mostra Ctrl.

## Deixe do seu jeito

- **Grave qualquer atalho**: o editor de atalhos grava atalhos de várias teclas como `C-x C-s` na notação do mapa de teclas ativo.
- **Reassocie, remova ou redefina** qualquer comando, e encontre um comando pelo nome ou digitando um atalho em qualquer notação.
- **Suas teclas vão com você**: atalhos de macros, ferramentas externas e configurações de execução acompanham você para outro mapa de teclas.
- **Só o que você muda**: suas substituições são salvas no `settings.json` por cima do mapa de teclas ativo.

A página de boas-vindas de uma instalação nova pergunta quais teclas seus dedos conhecem, com um botão para cada mapa de teclas.

## Modo Vim (alfa)

- **Os modos do Vim sobre o seu mapa de teclas**: modos normal, inserção, substituição e visual, operadores com movimentos e objetos de texto, contagens, registros, `.`, macros, marcas e a linha de comando `:`. Tudo o que o Vim não usa mantém os atalhos do mapa de teclas.
- **Conferido com o Neovim** em 345 casos gravados, com o desfazer, a indentação automática, os trechos e a conclusão do próprio editor no modo de inserção.
- **Seu vimrc**: `~/.editora/vimrc` aceita `set`, a família `map` e uma tecla leader, e um mapeamento pode executar qualquer comando do Editora.
- **Embutidos**: vim-surround, sneak e easymotion, vários cursores, `j` e `k` nas janelas de ferramentas e os modos do Vim em áreas de texto como a mensagem de commit.

Ative em **Configurações → Atalhos de teclado → Vim** ou com **Mapa de teclas: Ativar/desativar o modo Vim (Alfa)**. Ele é novo e ainda tem arestas; o [guia do modo Vim](/docs/vim/) lista o que ele cobre.

Veja o [guia de mapas de teclas](/docs/keymaps/#the-five-keymaps).
