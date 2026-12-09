---
title: "Modelos de arquivo"
summary: "Novo arquivo a partir de modelo: estruturas de um ou de vários arquivos que preenchem o autor, a data, o nome do arquivo e o pacote para você, com 37 incluídos e espaço para os seus."
description: "Novo arquivo a partir de modelo: 37 modelos incluídos, de um ou de vários arquivos, que pedem suas variáveis, além de modelos seus."
alt: "O seletor Novo arquivo a partir de modelo listando modelos de Java, HTML, Markdown, Python e shell"
source: "0c04bb1b1332"
---

Comece um arquivo a partir de um modelo em vez de uma página em branco ou de uma cópia do último. **Modelo: Novo arquivo a partir de modelo…**, `C-c C-n` no mapa de teclas Emacs ou o botão da barra de ferramentas, pede só o que não consegue preencher, e todos os campos já vêm preenchidos, então só **Criar** já dá um arquivo funcional.

## O que vem incluído

O Editora traz 37 modelos:

- **Código**: uma classe Java, um teste JUnit 5, scripts Python, Node.js, shell e Zsh, uma página HTML e um `pom.xml` do Maven.
- **XML**: um schema, uma folha de estilos XSLT e um arquivo XML ligado a um schema para que seja validado desde o início.
- **Arquivos que o Editora visualiza ou executa**: Markdown, Typst, Mermaid, Markwhen e requisições HTTP com arquivos de ambiente.
- **Escrita**: um README, um changelog, um registro de decisão, um post de blog e notas de reunião.
- **Arquivos de projeto**: licenças MIT e Apache 2.0, `.gitignore`, `.editorconfig`, modelos de issue e PR do GitHub e um Dockerfile para Java.
- **Projetos inteiros**: modelos de vários arquivos iniciam um projeto; veja [Iniciar um projeto](/features/starting-a-project/).

## Como ele preenche

- **Variáveis** como o autor, a data, o nome do arquivo e o pacote são preenchidas para você, e o cursor vai para onde o modelo indica.
- **Nada é sobrescrito**: antes de gravar, um modelo lista os arquivos que já existem.
- **Combina com o projeto**: os arquivos seguem o `.editorconfig` dele, e um script que começa com `#!` se torna executável.

## Seus próprios modelos

Adicione modelos em `~/.editora/templates/`, ou use **Modelo: Editar modelos do usuário…** para copiar um modelo incluído e alterá-lo.

Veja o [guia de modelos de arquivo](/docs/snippets-templates/#file-templates).
