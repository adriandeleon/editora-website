---
title: "Righelli e guide di rientro"
summary: "Righelli a qualsiasi colonna, con un set proprio per ogni linguaggio, e guide tenui a ogni livello di rientro, che proseguono attraverso le righe vuote."
description: "Righelli di colonna impostati globalmente o per linguaggio, e guide di rientro a ogni livello che attraversano le righe vuote e restano allineate con qualsiasi font."
alt: "Un file Rust con righelli alle colonne 60 e 80 e guide di rientro lungo ogni blocco annidato"
source: "b69830c7c5cb"
---

Vedi a colpo d’occhio il limite di lunghezza delle righe e a quale blocco appartiene una riga, in qualsiasi file, font o larghezza di tabulazione.

## Righelli

- **Qualsiasi colonna.** Un righello alla colonna 80 per impostazione predefinita, oppure quanti ne vuoi, come `80, 120`, impostati in **Impostazioni → Editor → Visualizzazione** o con **Editor: imposta righelli…**.
- **Per linguaggio.** Dai a un tipo di file le sue colonne, come `java: 100; python: 79, 88`, con **Editor: imposta righelli per questo linguaggio…**. Un linguaggio senza colonne non mostra righelli.
- **Dal progetto.** Un `max_line_length` di [`.editorconfig`](/features/editorconfig/) sostituisce il primo righello, e `off` li nasconde tutti.

## Guide di rientro

- **Una linea per ogni livello** di rientro, così i blocchi annidati sono facili da seguire. Le guide attraversano le righe vuote dentro un blocco, seguono i colori del tema e saltano le righe piegate.
- **Sempre sulle loro colonne**, misurate dal testo impaginato, così restano allineate con tabulazioni di qualsiasi larghezza, con un font proporzionale e quando i numeri di riga si allargano.
- **Leggere a qualsiasi dimensione.** Il loro costo dipende dalle righe sullo schermo, non dalla lunghezza del file.

Entrambi si nascondono in [modalità Zen](/features/zen-mode/) e in [modalità UI semplice](/features/simple-ui-mode/), e restano in [modalità Expert](/features/expert-mode/). Mostrali o nascondili con **Vista: Attiva/disattiva righelli** e **Vista: Attiva/disattiva guide di rientro**.

**Attivi per impostazione predefinita.** Disattivali in **Impostazioni → Editor → Visualizzazione**. Consulta la [guida a righelli e guide di rientro](/docs/configuration/#rulers-and-indent-guides).
