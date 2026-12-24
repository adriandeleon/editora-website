---
title: "Fechamento automático e correspondência de colchetes"
summary: "Digitar <code>([{</code> ou aspas insere o fechamento, digitar por cima o pula, uma seleção é envolvida e Backspace apaga um par vazio. O colchete ao lado do cursor é destacado junto com seu par."
description: "Colchetes e aspas se fecham enquanto você digita, você digita por cima do fechamento, envolve uma seleção e apaga o par de uma vez. O colchete no cursor mostra seu par."
alt: "Um script Python cuja última linha tem colchetes e aspas fechados automaticamente em volta do cursor"
source: "db57c8bfcc00"
---

Colchetes e aspas cuidam de si mesmos: o fechamento aparece quando você digita a abertura, e você nunca fica com um sobrando ou faltando.

- **Fecha enquanto você digita.** Digitar `(`, `[`, `{`, `"`, `'` ou `` ` `` adiciona o fechamento e mantém o cursor entre os dois.
- **Digita por cima do fechamento** quando ele está ao lado do cursor, então digitá-lo você mesmo não causa problema.
- **Envolve uma seleção** quando você digita uma abertura com texto selecionado.
- **Apaga em par.** Backspace dentro de um par vazio remove as duas metades.
- **Não atrapalha.** Um colchete só forma par onde cabe um fechamento, então `(` digitado antes de `foo` resulta em `(foo`, e o apóstrofo de `don't` fica como está.
- **Entende strings do Python.** Uma aspa depois de um prefixo como `f` ou `rb` forma par, e a terceira aspa de `"""` adiciona as aspas triplas de fechamento.
- **Mostra o par.** Quando o cursor está ao lado de um colchete, ele e seu par são destacados.

Veja o [guia de colchetes e aspas](/docs/editing/#brackets-and-quotes).
