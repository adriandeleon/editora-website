---
title: "Diagramas como código"
summary: "Uma visualização em 3 modos para arquivos Graphviz DOT (<code>.dot</code>/<code>.gv</code>) e PlantUML (<code>.puml</code>) pelos CLIs <code>dot</code> / <code>plantuml</code>, com exportação para SVG / PNG / PDF."
description: "Arquivos Graphviz DOT e PlantUML ganham as vistas Editor, Dividido e Visualização, desenhadas pelo dot e pelo plantuml, com exportação para SVG, PNG e PDF."
alt: "Um arquivo Graphviz DOT na vista Dividido, com o grafo desenhado ao lado do código-fonte"
source: "1259d8e59451"
---

Mantenha seus diagramas de arquitetura e UML como texto simples no repositório e veja-os desenhados ao lado do código-fonte enquanto edita.

- **Graphviz e PlantUML.** Arquivos `.dot` e `.gv` e arquivos `.puml` e `.plantuml` ganham as vistas Editor, Dividido e Visualização, desenhadas pelas ferramentas `dot` e `plantuml`.
- **Redesenho rápido.** Um diagrama sem alterações não é desenhado de novo, e o zoom redimensiona a imagem.
- **Exporte** um diagrama para SVG, PNG ou PDF com **Diagrama: Exportar (SVG/PNG/PDF)**, ou imprima-o.
- **Seguro de abrir.** O PlantUML roda em sandbox, então um diagrama não consegue puxar arquivos locais nem URLs.

Nada aparece até as ferramentas serem encontradas. Instale-as com seu gerenciador de pacotes, por exemplo `brew install graphviz plantuml`; **Configurações → Diagramas** mostra se cada uma foi encontrada.

**Ativado por padrão.** Desative em **Configurações → Diagramas**. Veja o [guia de diagramas](/docs/diagrams/).
