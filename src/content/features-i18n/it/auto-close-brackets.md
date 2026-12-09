---
title: "Chiusura automatica e corrispondenza delle parentesi"
summary: "Digitando <code>([{</code> o le virgolette si inserisce la chiusura, la si scavalca digitandola, si racchiude una selezione e Backspace cancella una coppia vuota. La parentesi accanto al cursore viene evidenziata insieme alla sua corrispondente."
description: "Parentesi e virgolette si chiudono mentre scrivi, si scavalcano, racchiudono una selezione e si cancellano in coppia. La parentesi al cursore mostra la sua compagna."
alt: "Uno script Python la cui ultima riga ha parentesi e virgolette chiuse automaticamente attorno al cursore"
source: "db57c8bfcc00"
---

Parentesi e virgolette si gestiscono da sole: la chiusura compare quando digiti l’apertura, e non ti ritrovi mai con una di troppo o una mancante.

- **Si chiude mentre scrivi.** Digitando `(`, `[`, `{`, `"`, `'` o `` ` `` si aggiunge la chiusura e il cursore resta in mezzo.
- **Scavalca la chiusura** quando questa si trova accanto al cursore, così digitarla tu non fa danni.
- **Racchiude una selezione** quando digiti un’apertura con del testo selezionato.
- **Si cancella in coppia.** Backspace dentro una coppia vuota rimuove entrambe le metà.
- **Non intralcia.** Una parentesi si accoppia solo dove può andare una chiusura, quindi `(` digitata prima di `foo` dà `(foo`, e l’apostrofo in `don't` resta com’è.
- **Conosce le stringhe Python.** Una virgoletta dopo un prefisso come `f` o `rb` si accoppia, e la terza virgoletta di `"""` aggiunge le tre virgolette di chiusura.
- **Mostra la corrispondenza.** Quando il cursore si trova accanto a una parentesi, questa e la sua compagna vengono evidenziate.

Consulta la [guida a parentesi e virgolette](/docs/editing/#brackets-and-quotes).
