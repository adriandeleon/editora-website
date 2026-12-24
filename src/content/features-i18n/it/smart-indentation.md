---
title: "Rientro intelligente"
summary: "<kbd>Enter</kbd> mette la riga successiva dove il linguaggio se l’aspetta, le chiusure si allineano alle aperture, e Backspace cancella un rientro con una sola pressione."
description: "Rientro per linguaggio su Invio e quando digiti una chiusura, rientri sospesi PEP 8 per Python, e un Backspace che cancella il rientro con una sola pressione."
alt: "Un file Python in cui la nuova riga sotto un’istruzione for viene rientrata automaticamente"
source: "f102d5a86747"
---

Passi meno tempo a sistemare gli spazi: ogni nuova riga parte alla profondità giusta per il linguaggio che stai scrivendo, e Backspace toglie un rientro con una sola pressione.

- **Invio mantiene il rientro** della riga corrente, e aggiunge un livello dopo un’apertura di blocco come `{`, un `:` finale in Python o YAML, `do` o `then` nella shell, o un tag aperto.
- **Le coppie si aprono in un blocco.** Invio tra `{` e `}` mette il cursore su una riga rientrata con la chiusura spostata sotto.
- **Le chiusure si allineano.** Digitare `)`, `]`, `}` o una parola chiave di chiusura come `end`, `fi` o `done` riporta la riga al livello della sua apertura.

## In ogni linguaggio

- **Python** segue PEP 8: `else`, `except` e `finally` si allineano al loro `if` o `try`, Invio dopo `return` o `pass` esce di un livello, e una parentesi aperta dà un rientro sospeso. **Tab** dà a una riga il rientro che le darebbe Invio.
- **Gli script shell** rientrano come li dispone shfmt: i corpi dei `case` rientrano, `fi`, `done` ed `esac` si allineano, e la parola di chiusura di un here-document resta al margine così bash la trova ancora.
- **I linguaggi con parentesi graffe** come Java, JavaScript e TypeScript rientrano il corpo di un `case`, l’unica istruzione sotto un `if` senza graffe, l’argomento successivo di una chiamata aperta e una catena di chiamate con `.`. Invio dentro `/** … */` lo continua con ` * `.

## Backspace e stile di rientro

- **Backspace intelligente** cancella l’intero rientro di una riga con una sola pressione, e su una riga vuota rientrata automaticamente torna alla fine della riga sopra. In Python e YAML, dove il rientro fa parte della sintassi, toglie un livello alla volta.
- **Tabulazioni o spazi** vengono letti dal file. Un file Python che li mescola in un modo che Python rifiuta mostra "rientro misto" nella barra di stato.

Consulta la [guida alla modifica](/docs/editing/#auto-indent).
