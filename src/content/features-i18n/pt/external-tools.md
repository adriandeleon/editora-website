---
title: "Ferramentas externas"
summary: "Defina seus próprios comandos de linha de comando e execute-os sobre o arquivo ou buffer atual, com macros <code>$Name$</code>, envio pela entrada padrão e saída para um console ou de volta para o texto."
description: "Execute suas próprias ferramentas de linha de comando sobre o arquivo ou a seleção atual, com macros $Name$, envio pela entrada padrão e saída para um console ou de volta para o texto."
alt: "O seletor Ferramentas externas: Executar listando três ferramentas e o que cada uma faz com sua saída"
source: "a2c480be60ca"
---

Transforme qualquer ferramenta de linha de comando num comando do Editora: execute um verificador sobre o arquivo atual, ou passe a seleção por `jq`, `sort` ou `sed` e coloque o resultado de volta.

- **Defina uma ferramenta** em **Configurações → Ferramentas externas** com seu comando, argumentos, entrada e saída. A lista começa vazia.
- **Preencha o contexto** com macros como `$FilePath$`, `$SelectedText$` e `$LineNumber$`, oito ao todo, para o arquivo atual, a seleção, o cursor e o projeto.
- **Envie texto para ela.** Uma ferramenta pode enviar a seleção ou o buffer inteiro para a entrada padrão do comando.
- **Escolha para onde vai a saída:** um console somente leitura, a seleção, o buffer inteiro como uma única edição reversível, ou o cursor.
- **Execute-a como qualquer comando.** Cada ferramenta é um comando próprio na paleta que você pode associar a uma tecla, e **Ferramentas externas: Executar…** e **Ferramentas externas: Reexecutar última** escolhem ou repetem uma.

As ferramentas rodam em segundo plano com um limite de tempo, então uma ferramenta lenta nunca congela o editor. As ferramentas externas ficam desligadas no [modo de interface simples](/features/simple-ui-mode/).

Veja o [guia de ferramentas externas](/docs/external-tools/#macros).
