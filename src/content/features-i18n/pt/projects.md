---
title: "Projetos"
summary: "Espaços de trabalho de uma pasta, cada um em sua <strong>própria janela</strong> com sua sessão salva, explorados como árvore de arquivos ou no Mapa do projeto, com configurações que a equipe pode versionar."
description: "Projetos de uma pasta, cada um em sua própria janela com uma sessão salva, uma árvore de arquivos e o Mapa do projeto, e configurações que a equipe pode versionar."
alt: "Um arquivo Java aberto no projeto do Editora, com as pastas do projeto na árvore Projeto à direita e o menu Git na barra de menus"
source: "86be4cbc982f"
---

Um projeto é uma pasta que abre em sua própria janela e lembra como você a deixou, então alternar entre repositórios nunca mistura seus arquivos, abas ou configurações.

## Uma janela por projeto

- **Abra uma pasta** com `C-x C-p` no mapa de teclas do Emacs, ou **Projeto: Abrir pasta…** na paleta; troque com `C-x p` ou **Projeto: Trocar…**.
- **Sua própria sessão**: os arquivos abertos com seus cursores e fixações, a aba ativa, as dobras, o layout dos [grupos de editores](/features/editor-groups/) e as janelas de ferramentas, tudo volta.
- **Seu próprio escopo**: tudo numa janela age sobre o projeto dela, e marcadores, notas e [configurações de execução](/features/run-configurations/) pertencem a ele.
- **Pastas remotas** também são projetos: uma [pasta num servidor](/features/remote-sftp/) ganha sua própria janela, abas e confiança.
- **Fechar** um projeto leva você de volta à sessão global.

## Árvore e mapa

A janela de ferramentas Projeto mostra a pasta como uma árvore, com seleção múltipla, arrastar para mover e as ações de arquivo que você espera. O botão **Mapa** dela abre o mesmo projeto no [Mapa do projeto](/features/project-map/), e os dois compartilham um menu de contexto, então Novo, renomear, Histórico local, marcadores, Git e o resto funcionam em ambos.

Para começar um projeto a partir de um arquétipo ou de um modelo, veja [Começar um projeto](/features/starting-a-project/).

## Configurações que você pode versionar

Um projeto pode trazer `.editora/settings.json`, cujos valores substituem os seus para quem o abrir:

- **Edição**: indentação, tamanho da tabulação, réguas, quebra de linha, espaços no fim da linha, a quebra de linha final e o idioma da verificação ortográfica.
- **Ferramentas**: o comando que cada ferramenta de compilação executa, os programas de depuração de Java, Python e JavaScript, e o JDK e as ferramentas de compilação que o projeto usa.
- **Servidores de linguagem**: qual deles roda para uma linguagem, e se roda.

Assim, um repositório pode usar indentação de dois espaços e um servidor com JDK 17 enquanto outro usa tabs e JDK 25, sem nenhuma configuração global para trocar. Os valores passam a valer depois que a pasta é marcada como confiável, e o `.editorconfig` continua tendo prioridade. Numa janela de projeto, as Configurações alternam entre **Todos os projetos** e **Este projeto** no topo, e **Projeto: editar as configurações do projeto…** cria o arquivo com um exemplo. Aparência, mapa de teclas e fontes continuam pessoais.

**Ativado por padrão.** Desative em **Configurações → Espaço de trabalho** (**Ativar projetos**). Veja o [guia de projetos](/docs/workspace/#projects).
