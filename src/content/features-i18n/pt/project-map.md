---
title: "Mapa do projeto"
summary: "Veja um projeto como um <strong>mapa</strong>: pastas como colunas numa tela, o código que você segue como cartões conectados, revisão de branch, dependências e hotspots, e percursos que guiam uma equipe pelo código."
description: "Veja um projeto como um mapa numa janela própria: colunas de pastas numa tela, cartões de código, chamadores e hierarquias como cartões conectados, hotspots e percursos."
alt: "O Mapa do projeto: colunas de pastas ligadas por curvas, um arquivo Java selecionado e sua coluna Estrutura"
source: "99e3e13bd762"
---

---
---
O Mapa do projeto dispõe um [projeto](/features/projects/) como pastas numa tela, com o código aberto em cartões ao lado delas, para você explorar uma base de código, seguir uma cadeia de chamadas ou revisar um branch sem perder o lugar. Ele abre numa **janela própria**: `C-c o m` no mapa de teclas do Emacs, `Alt+Shift+1` nos outros (`Cmd+Shift+1` no macOS), ou o botão **Mapa** na janela de ferramentas Projeto.

## Navegue pelas pastas

- **Colunas** abrem os filhos de uma pasta na coluna seguinte, e o caminho que levou até ali continua na tela.
- **Cadeias de filho único** como `src/main/java/com/acme` abrem como uma só coluna.
- **Mova e aproxime** arrastando e com a roda do mouse. Com o zoom afastado, as colunas viram blocos com rótulo, então até um projeto grande cabe.
- **Revele** o arquivo que você está editando com `C-c o r` no mapa de teclas do Emacs, `Alt+F1` nos outros.
- **Lugares lembrados**: pastas abertas, seleção, zoom e cartões voltam depois de reiniciar.

## Leia código em cartões

![Um cartão de visualização somente leitura de Shelf.java no Mapa do projeto, aberto além da coluna do arquivo e ligado à linha dele por um conector, mostrando Java com realce de sintaxe, com a última alteração do arquivo e os botões do cartão no cabeçalho](/screenshots/docs/project-map-card.png "Um cartão de visualização abre além da coluna do arquivo, ligado à linha dele.")

- **Cartões de visualização** abrem pelo **olho** de um arquivo: somente leitura, realçados como no editor, com o texto não salvo incluído, e ligados à sua linha.
- **Cartões de declaração** mostram uma classe ou um método, escolhido na coluna **Estrutura** de um arquivo.
- **Como no editor**: cores semânticas, inlay hints, problemas e contagens de uso, e uma margem que define breakpoints e roda testes.
- **Notas pessoais** ficam ao lado das linhas a que pertencem; selecione linhas num cartão para adicionar uma [Nota pessoal](/features/bookmarks-notes/).

## Siga o código

![Mostrar chamadores como cartões em Pricing.apply: os chamadores em Shelf.checkout e dois testes de ShelfTest abrem como cartões em volta de Pricing.java, cada um ligado a ele por uma aresta tracejada com o rótulo “por nome”](/screenshots/map/references.png "Sem um servidor de linguagem rodando, os chamadores são encontrados pelo nome, e as arestas dizem isso.")

- **Ir para a definição e Localizar utilizações** dentro de um cartão respondem com mais cartões, cada um ligado por uma aresta com rótulo.
- **Chamadores, chamados e referências** abrem como cartões em volta de uma declaração.
- **Hierarquias e o Grafo de símbolos** mostram os chamadores, chamados, supertipos e subtipos de um método como cartões para percorrer.
- **Nenhum servidor de linguagem necessário**: um [servidor de linguagem](/features/lsp/) em execução responde; sem ele, o Editora compara nomes e desenha essas arestas tracejadas.

## Revise e entenda uma base de código

![Mostrar alterações recentes no repositório do Editora: linhas tingidas e sublinhadas conforme a frequência com que mudaram, com uma dica dizendo 5 commits em 90 dias, último: Adrian De Leon, há 2 semanas, e os donos: @adriandeleon de .github/CODEOWNERS](/screenshots/map/recent-changes.png "Calor das alterações recentes, com o número de commits, o último autor e os donos na dica.")

- **Revisar alterações** mostra cada arquivo alterado e seu diff num cartão, ou tudo o que o seu branch altera, como um pull request faz.
- **Dependências** mostra o que um arquivo ou pasta usa e o que o usa, lido das linhas de import, sem build.
- **Métricas de código** pontua hotspots: código que é ao mesmo tempo complexo e alterado com frequência.
- **Alterações recentes** tinge cada linha conforme a frequência com que mudou em 90 dias, e nomeia seus donos a partir do `CODEOWNERS`.
- **Visão geral do projeto** resume o README, o build, as linguagens, os pontos de entrada e os testes no primeiro Mapa de uma sessão.

## Busque e filtre

![Alterações Git com Ocultar o resto ativado: só os arquivos alterados e as pastas que levam até eles ficam, com um selo de 65 linhas ocultas, contagens exibidas/total em cada coluna e uma linha N ocultas embaixo de cada uma](/screenshots/map/filters.png "Alterações Git com Ocultar o resto: só os arquivos alterados e suas pastas ficam, e cada coluna conta o que ocultou.")

- **Busque no projeto inteiro** por nome ou caminho, `@` para declarações ou `%` para texto.
- **Filtros** mantêm só arquivos abertos, não salvos, alterados no Git, com marcador, com nota ou com problemas. **Ocultar o resto** tira os demais.

## Salve visões e compartilhe tours

![Um percurso em reprodução: a barra diz Parada 2 de 4, Pricing.discountFor, o cartão realça as linhas desse método e a nota da parada fica presa ao lado](/screenshots/map/trail.png "Um percurso na segunda parada: o cartão mostra as linhas da parada, com a nota ao lado.")

- **Vistas de trabalho** trazem de volta exatamente a visão que você salvou.
- **Percursos** são tours guiados: cartões como paradas, uma nota em cada uma, reproduzidos com `Ctrl+Right` (`Cmd+Right` no macOS). Eles ficam em `.editora/map-trails/`, então a equipe pode versioná-los.
- **Imprimir, PDF e Exportar** geram o Mapa inteiro.
- **Teclado**: cada linha e cada botão é um comando que você pode associar a uma tecla.

Veja o [guia do Mapa do projeto](/docs/project-map/).
