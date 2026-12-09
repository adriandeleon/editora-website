---
title: "Núcleo orientado a comandos"
summary: "Cada ação é um comando registrado, associado a um atalho ou a uma pesquisa de <kbd>M-x</kbd> de distância. São mais de 1.600 comandos e nenhuma ação oculta."
description: "Cada ação do Editora é um comando registrado com id, título e descrição: mais de 1.600, a uma pesquisa de M-x de distância, e associáveis a qualquer tecla."
alt: "A paleta de comandos filtrada por \"git\", listando comandos do Git com a descrição do que está destacado"
source: "b3c561305a2a"
---

O Editora não tem ações ocultas. Cada recurso (salvar, alternar um marcador, iniciar o depurador, trocar de tema) é um comando registrado com um id e um título. Quatro coisas são construídas sobre esse registro:

- A **paleta de comandos** (`M-x`) faz uma pesquisa aproximada em todos os mais de 1.600 comandos, cada um com uma descrição de uma linha. Um comando também é encontrado pela primeira parte do seu id, então "markdown table" encontra os comandos `Table: …`.
- Os **atalhos de teclado** são um mapa de um atalho para um id de comando, então qualquer coisa pode ser associada ou reassociada.
- Os **botões da barra de ferramentas** disparam os mesmos comandos, então a interface e o teclado nunca se desencontram.
- A **[barra de menus](/features/menu-bar/)** é uma visão selecionada do mesmo registro, então cada item mostra seu atalho atual e nunca pode citar uma ação que não existe.

Se você consegue descrever, consegue encontrar digitando algumas letras. Na paleta, a tecla de documentação (`C-h` no mapa de teclas Emacs; nos outros, a linha de dicas indica qual é) abre a página do comando destacado no guia do usuário que acompanha o Editora, o mesmo que **Ajuda ▸ Documentação** abre: o guia da versão que você usa, legível offline. Navegue pela [lista completa de comandos](/commands/).

Veja o [guia de navegação](/docs/navigation/#command-palette).
