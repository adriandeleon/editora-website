---
title: "Marcadores e notas"
summary: "Marcadores para voltar depois e Notas pessoais em Markdown sobre o código, ambos guardados fora dos seus arquivos-fonte e listados em todo o projeto."
description: "Marcadores de linha com indicador na margem e notas pessoais em Markdown sobre palavras, linhas, intervalos, arquivos e pastas, guardados fora dos seus arquivos-fonte."
alt: "A caixa de diálogo Nota pessoal sobre um arquivo Java, com indicadores de marcador na margem"
source: "63e45b21ef3b"
---

Marque os lugares aos quais quer voltar e faça anotações sobre o código sem escrevê-las no arquivo. Ambos acompanham o código conforme ele muda e pertencem ao [projeto](/features/projects/) em que você está.

## Marcadores

- **Alterne** um marcador numa linha com `C-c m` no mapa de teclas Emacs, ou com **Adicionar marcador / Remover marcador** no menu de contexto do editor. Um indicador na margem o mostra, e ele pode levar uma nota curta.
- **Salte** com `C-c ]` e `C-c [` dentro de um arquivo, ou com `M-g b` para escolher um de qualquer arquivo. Os outros mapas de teclas têm **Marcadores: Ir para…** na paleta.
- **Mnemônicos**: **Marcadores: Definir mnemónica** dá a um marcador um caractere, e cada dígito tem um comando que você pode associar a uma única tecla.
- **A janela Marcadores** os lista entre arquivos na ordem que você escolher, arrastando ou com Alt+Up e Alt+Down.

## Notas pessoais

- **Adicione uma nota** a uma palavra, uma linha, um intervalo, um arquivo ou uma pasta com `C-c n` no mapa de teclas Emacs, ou com **Adicionar nota pessoal** no menu de contexto.
- **Fora do arquivo**, então as notas funcionam em código somente leitura, gerado ou compartilhado, e para contexto que não pertence ao código-fonte.
- **Markdown**: um trecho anotado fica colorido, e passar o mouse sobre ele mostra a nota renderizada.
- **Acompanham o código** em edições, renomeações e alterações externas.
- **Encontre-as de novo** com `M-g n` no mapa de teclas Emacs, **Pesquisar notas** ou a janela Notas pessoais. Notas de pasta aparecem como dicas na árvore Projeto.
- **Resolva** uma nota com **Alternar nota resolvida** quando ela estiver concluída, ou reabra-a da mesma forma.
- **No [Mapa do projeto](/features/project-map/)**, as notas ficam ao lado das linhas do cartão a que pertencem.

**Ativado por padrão.** Desative as Notas pessoais em **Configurações → Espaço de trabalho → Recursos** (**Ativar notas pessoais**). Veja o [guia de marcadores e notas](/docs/bookmarks-notes/).
