---
title: "Diff e merge"
summary: "Compare arquivos, pastas, patches e alterações do Git lado a lado ou em modo unificado, aplique alterações bloco a bloco e resolva conflitos de merge em três vias."
description: "Diffs lado a lado e unificados de arquivos, pastas, patches e alterações do Git, com destaque de palavras, ações por bloco e um resolvedor de merge em três vias."
alt: "Um arquivo Java lado a lado com sua versão HEAD, com a linha e as palavras alteradas destacadas"
source: "c7dbb1be7dc9"
---

Veja exatamente o que mudou, aproveite as partes que quiser e resolva conflitos de merge sem editar marcadores de conflito à mão.

## Compare qualquer coisa

- **Um arquivo com o Git**: **Diff: Comparar com HEAD** (`C-x v =` no mapa de teclas Emacs), ou com um commit, branch ou tag. Edições não salvas contam.
- **Dois arquivos ou duas pastas**, ou um arquivo com a área de transferência ou com um texto vazio.
- **Um conjunto inteiro de alterações**: todas as alterações preparadas (staged) ou da árvore de trabalho, ou um arquivo `.patch`, abrem como uma única revisão que você percorre arquivo por arquivo.

## Leia as alterações

- **Lado a lado ou unificado**, com as palavras alteradas destacadas dentro de cada linha e uma visão geral do arquivo inteiro na borda direita.
- **Corte o ruído**: ignore espaços em branco ou maiúsculas e minúsculas, recolha linhas sem alteração, quebre linhas longas ou troque os lados.
- **Alinhe linhas relacionadas** com o alinhamento inteligente, para que uma linha alterada fique ao lado da sua versão antiga mesmo quando linhas foram inseridas ou removidas em volta dela.
- **Inteligência de código dos dois lados**: documentação flutuante, Ir para a definição, Localizar referências e Mostrar no mapa funcionam num diff, também nas linhas da própria revisão.
- **Revise vários arquivos em ordem**: primeiro o código-fonte, depois testes, configuração e documentação, com os arquivos gerados guardados à parte. Marque cada arquivo como visto, ou peça à IA uma explicação guiada.
- **Comente enquanto lê**: adicione comentários de revisão em linhas do lado do seu arquivo, como no editor. Veja [Git](/features/git/).

## Aplique o que quiser

- **Leve uma alteração** para o seu arquivo com as ações da margem, cada uma reversível, ou edite um rascunho do resultado e salve-o.
- **Trabalhe com o Git** a partir do diff: prepare, tire da preparação ou reverta um bloco ou uma única linha, copie um bloco ou abra a linha alterada no editor.
- **Exporte** a comparação como patch.

## Resolva conflitos

**Merge: Resolver conflitos** abre um resolvedor em três vias a partir da base, do nosso e do deles do Git. Edições compatíveis se combinam sozinhas, cada conflito restante oferece Nosso, Deles, Ambos ou Base, e uma resolução completa salva o arquivo e o prepara para commit. Edições em linhas vizinhas contam como um único conflito, como no Git, então nada é mesclado sem você ver.

Veja o [guia de diff e merge](/docs/diff-merge/).
