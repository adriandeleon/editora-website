---
title: "Somente leitura / modo Visualização"
summary: "Deixe um buffer somente leitura para navegar sem editar, com um aviso de Modo Visualização e paginação estilo pager com <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Deixe um buffer somente leitura com o aviso do modo Visualização e teclas de pager. Arquivos de 200.000 linhas ou 16 MB, linhas longas e código minificado abrem assim."
alt: "Um arquivo Java no modo Visualização, com um aviso âmbar e um botão Ativar edição"
source: "c30667f17414"
---

Leia um arquivo sem o risco de alterá-lo sem querer. No modo Visualização, a digitação e os comandos de edição ficam bloqueados, enquanto realce, dobras, busca e cópia continuam funcionando.

- **Ative ou desative** com `C-x C-q` no mapa de teclas do Emacs, ou **Exibir: Alternar somente leitura (modo Visualização)** na paleta.
- **Um aviso** acima do editor diz que o arquivo é só para leitura, com um botão **Ativar edição** quando o arquivo pode ser gravado.
- **Pagine como num pager**: Espaço desce uma página e Backspace sobe uma.
- **Arquivos que você não pode gravar** abrem somente leitura, e Salvar pergunta antes de substituir um deles.
- **Arquivos enormes abrem no modo Visualização**: 200.000 linhas ou 16 MB ou mais, uma linha de um milhão de caracteres, ou código minificado. O aviso diz o motivo.
- **Lembrado por arquivo**, então um arquivo que você deixou somente leitura continua assim.

Veja o [guia de somente leitura e modo Visualização](/docs/editing/#read-only-and-view-mode).
