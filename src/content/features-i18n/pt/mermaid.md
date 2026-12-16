---
title: "Diagramas Mermaid"
summary: "Renderize diagramas Mermaid dentro do Markdown e em arquivos <code>.mmd</code> avulsos, com lint ao vivo e exportação para SVG / PNG / PDF."
description: "Diagramas Mermaid renderizados nas visualizações de Markdown e em arquivos .mmd pelo mmdc, com lint ao vivo pelo maid e exportação para SVG, PNG e PDF."
alt: "Um fluxograma Mermaid na visão Dividido, com o diagrama renderizado ao lado do código-fonte"
source: "3cfa2b674133"
---

Desenhe fluxogramas, diagramas de sequência e gráficos como texto, e veja-os renderizados enquanto escreve, em documentos Markdown e em arquivos próprios.

- **No Markdown**, um bloco ` ```mermaid ` vira um diagrama na [visualização](/features/markdown-preview/), desenhado para o tema claro ou escuro da visualização.
- **Em arquivos `.mmd`**, o diagrama ganha as visões Editor, Dividido e Visualização.
- **Lint ao vivo** sublinha erros enquanto você digita, com a linha e a coluna exatas, quando o linter `maid` está instalado.
- **Conclusão** oferece palavras-chave do Mermaid dentro de um bloco.
- **Exporte** um diagrama para SVG, PNG ou PDF com **Mermaid: Exportar diagrama (SVG/PNG/PDF)**. O HTML exportado do Markdown inclui os diagramas desenhados.

Os diagramas são desenhados pelo comando `mmdc`, e nada aparece até que ele seja encontrado. Instale-o com o botão **Instalar…** em **Configurações → Mermaid**, que mostra se cada ferramenta foi encontrada, e acrescente o linter com `npm i -g @probelabs/maid`.

**Ativado por padrão.** Desative em **Configurações → Mermaid**. Veja o [guia do Mermaid](/docs/markdown/#mermaid-diagrams).
