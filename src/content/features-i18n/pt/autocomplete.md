---
title: "Preenchimento automático"
summary: "Conclusão enquanto você digita: um popup para código (LSP + trechos) e texto fantasma em linha para prosa. Acione com <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Um popup de conclusão que junta resultados do servidor de linguagem e trechos para código, e sugestões em texto fantasma em linha para prosa."
alt: "Uma ilustração genérica de um editor, com linhas de código esmaecidas e a palavra Autocomplete"
source: "7988251ce0fe"
---

A conclusão poupa teclas e a ida até a documentação: o Editora sugere o que vem a seguir enquanto você digita, a partir do seu servidor de linguagem e dos trechos no código, e de uma lista de palavras na prosa.

- **Um único popup no código** junta resultados do servidor de linguagem e trechos; Enter ou Tab aceita.
- **A lista completa**: tudo o que o servidor oferece é listado, então `os.` em Python mostra todos os membros do módulo.
- **A documentação ao lado da lista** mostra a assinatura e a documentação do item destacado, alargando-se para caber uma assinatura longa.
- **Trechos** iniciam uma sessão de paradas de tabulação, então Tab percorre os campos a preencher.
- **Os imports vêm junto**: aceitar um item Java adiciona o import dele, e um único desfazer remove os dois.
- **Um servidor lento avisa**: uma linha como "Aguardando Pyright…" aparece até a resposta dele chegar.
- **Texto fantasma na prosa** completa a palavra que você está digitando em texto simples e Markdown como um sufixo esmaecido; Tab aceita.

A conclusão aparece enquanto você digita. Para pedi-la, pressione `C-M-i` ou `M-/` no mapa de teclas Emacs, ou `Ctrl+Space` nos outros.

**Ativado por padrão.** Desative em **Configurações → Conclusão de código**, onde palavras, trechos e palavras-chave do Mermaid têm cada um seu próprio interruptor. Veja o [guia de linguagens](/docs/languages/#autocomplete).
