---
title: "Alternar comentários"
summary: "Uma tecla comenta ou descomenta a linha ou a seleção na sintaxe da própria linguagem: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> e as demais."
description: "Uma tecla comenta ou descomenta a linha ou a seleção na sintaxe da própria linguagem, mantém a indentação e nunca mexe numa linha shebang."
alt: "Um método Java comentado como um único comentário de bloco, com as linhas destacadas"
source: "ff4ceaa7b5da"
---

Comente uma linha ou um bloco com uma tecla, em qualquer linguagem em que você esteja, e pressione-a de novo para trazer o código de volta.

- **Uma tecla** para todas as linguagens: **Editar: Alternar comentário** é `M-;` no mapa de teclas Emacs e `Ctrl+/` nos outros mapas de teclas (`Cmd+/` no macOS).
- **A sintaxe certa**: `//` e `/* */` em Java e linguagens parecidas com C, `#` em Python, shell e YAML, `<!-- -->` em HTML, XML e Markdown, `--` em SQL, e assim por diante.
- **Linhas ou blocos.** Uma única linha recebe um comentário de linha e uma seleção de várias linhas um comentário de bloco, ou a forma que a linguagem tiver.
- **Marcadores organizados.** A indentação é mantida, e os marcadores de várias linhas ficam alinhados numa mesma coluna.
- **Scripts continuam executáveis.** Uma linha shebang `#!` nunca é comentada, e um here-document do shell fica como está, a menos que você selecione a linha que o abre.
- **Segue o arquivo.** Num arquivo INI como `setup.cfg`, o caractere de comentário é o que o arquivo usa.

Veja o [guia de comentários](/docs/editing/#comments).
