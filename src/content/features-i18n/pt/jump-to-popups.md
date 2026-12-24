---
title: "Popups de salto"
summary: "Salte com pesquisa aproximada para arquivos recentes, símbolos, abas abertas e janelas de ferramentas, além de um localizador de caminhos no estilo do <code>find-file</code> do Emacs."
description: "Seletores com pesquisa aproximada para arquivos recentes, símbolos, abas abertas, janelas de ferramentas, marcadores e notas, além de um localizador de caminhos no estilo find-file do Emacs."
alt: "O seletor Ir para a estrutura listando uma classe Java e seus métodos"
source: "743ba073ba64"
---

Chegue a qualquer lugar de um projeto sem tocar no mouse. Cada seletor abre com um atalho, filtra enquanto você digita e mostra no rodapé uma legenda das suas teclas.

- **Arquivos recentes: Ir para…** (`C-x C-r` no mapa de teclas Emacs) reabre um arquivo que você tinha aberto.
- **Estrutura: Ir para…** (`M-g i`) lista os símbolos do arquivo atual.
- **Arquivos abertos: Ir para…** (`C-x b`) alterna entre as abas abertas.
- **Painéis: Ir para…** (`M-g t`) abre qualquer janela de ferramentas pelo nome.
- **Marcadores: Ir para…** (`M-g b`) e **Ir para nota…** (`M-g n`) chegam aos seus marcadores e notas em todos os arquivos.
- **Arquivo: Localizar arquivo…** (`C-x C-f`) é um localizador de caminhos no estilo do Emacs: Tab completa, Enter entra numa pasta ou abre um arquivo, criando-o se necessário, e `C-d` abre uma pasta como projeto.

**Classificação inteligente**: cada seletor pontua o que você digitou pela contiguidade, pelos limites de palavras e de camelCase e pela caixa exata, e põe em negrito os caracteres correspondentes, então `mcon` encontra `MainController` primeiro.

Os outros mapas de teclas associam vários destes no estilo dos seus próprios editores; veja os [atalhos de teclado](/keybindings/). Quando não souber qual seletor contém algo, use [Pesquisar em todos os lugares](/features/search-everywhere/).

Veja o [guia de navegação](/docs/navigation/#jump-pickers).
