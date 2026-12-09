---
title: "Macros de teclado"
summary: "Grave uma sequência de edições e repita-a: no mapa de teclas do Emacs, <kbd>F3</kbd> para começar, <kbd>F4</kbd> para parar, <kbd>C-x e</kbd> para repetir. Dê nome às macros, salve-as e associe-as a teclas."
description: "Grave macros de teclado com comandos e texto digitado, repita-as como um único passo de desfazer e salve macros com nome que viram comandos com atalho."
alt: "A paleta de comandos filtrada por \"macro\", listando os comandos de macro com F3, F4 e C-x e"
source: "4420260b2637"
---

Quando a mesma edição precisa acontecer quarenta vezes, faça uma vez e deixe o Editora repetir. Uma macro grava os comandos que você executa e o texto que você digita, e os repete exatamente, com indentação e fechamento automáticos incluídos.

## Grave e repita

- **Gravar**: `F3` começa a gravação e `F4` para, no mapa de teclas do Emacs; `Esc` cancela e mantém a macro anterior.
- **Repetir**: `C-x e` repete a última macro, e **Macro: Repetir última N vezes** a repete quantas vezes você pedir.
- **Tudo o que você faz conta**: o texto digitado na barra de busca, num prompt ou num seletor também é gravado, então uma busca é repetida como busca.
- **Um passo de desfazer**: uma repetição inteira é desfeita de uma vez.

## Guarde as boas

- **Macro: Nomear e guardar última** mantém uma macro entre sessões.
- **Cada macro salva é um comando** próprio, então aparece na paleta e aceita um atalho em **Configurações → Atalhos de teclado**.
- **Macro: Executar guardada** e **Macro: Eliminar guardada** escolhem entre as suas macros salvas.

Nos mapas de teclas CUA e Sublime Text, `F3` é Localizar, então o CUA começa e para a gravação com `Ctrl+Shift+R` (`Cmd+Shift+R` no macOS) e o Sublime Text repete com `Ctrl+Shift+Q`. Em todos os mapas de teclas, os comandos de macro estão na paleta.

Veja o [guia de macros](/docs/macros/#record-and-replay).
