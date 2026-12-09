---
title: "Navegação no código"
summary: "Ir para símbolo <strong>sem servidor de linguagem</strong>, deslocamento fixo, Espreitar definição, abas de pré-visualização e saltos entre arquivos relacionados. Percorra o código sem perder o seu lugar."
description: "Ir para símbolo e Ir para a definição sem servidor de linguagem, links com Ctrl ou Cmd, deslocamento fixo, Espreitar definição, abas de pré-visualização e arquivos relacionados."
alt: "O seletor Ir para símbolo do projeto sobre um arquivo Java, listando classes com seus arquivos e linhas"
source: "fe517bfb8aa8"
---

A navegação precisa de duas coisas: um símbolo tem de ser **encontrável**, e você tem de conseguir saltar até ele **sem perder o seu lugar**.

## Encontre

- **Ir para símbolo do projeto** pesquisa todas as declarações do projeto com o índice próprio do Editora, então funciona logo na primeira execução e em 19 linguagens sem nenhum servidor instalado.
- **Ir para a definição** usa o mesmo índice quando nenhum servidor está em execução: procura o nome no cursor dentro do arquivo e depois no projeto.
- **Um [servidor de linguagem](/features/lsp/) em execução** dá respostas melhores e assume quando é iniciado.
- **Resultados confiáveis**: o índice deixa de fora o que não tem certeza, então nunca leva você a um lugar que não existe.

## Não perca o seu lugar

- **O deslocamento fixo** prende os cabeçalhos dos escopos envolventes acima do código, então, no fundo de um método longo, você ainda vê a que ele pertence.
- **Passar o mouse com Ctrl** (Cmd no macOS) sublinha o símbolo sob o ponteiro quando Ir para a definição consegue segui-lo; clique para ir até lá.
- **LSP: Espreitar definição** mostra uma definição sobre o editor e deixa sua posição, rolagem e abas como estavam. Enter faz o salto de verdade; requer um servidor de linguagem.
- **Abas de pré-visualização** reutilizam uma única aba enquanto você navega, em vez de abrir uma por arquivo. O título dela fica em itálico, e editar o arquivo ou abri-lo de fato a transforma numa aba normal.
- **Ir: Locais recentes…** lista o rastro da sessão com a linha em que você estava, e pré-visualiza cada item enquanto você percorre a lista com as setas.
- **Ir: Ficheiro relacionado** (`C-c S-t` no mapa de teclas Emacs) salta entre um teste e o código que ele testa, um cabeçalho e sua implementação, ou um componente e sua folha de estilos.

Veja o [guia de navegação no código](/docs/code-navigation/#go-to-symbol-in-project).
