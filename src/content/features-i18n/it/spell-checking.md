---
title: "Controllo ortografico"
summary: "Sottolineature rosse ondulate nella prosa, nei commenti e nelle stringhe, mai nei tuoi identificatori, con i suggerimenti a un clic destro di distanza. Inglese, spagnolo e francese."
description: "Controllo ortografico per prosa, commenti e stringhe in inglese, spagnolo e francese, con suggerimenti, un dizionario personale e un dizionario tecnico."
alt: "Un paragrafo Markdown con quattro parole errate sottolineate in rosso"
source: "569b37f9d45f"
---

Gli errori di battitura ricevono una sottolineatura rossa ondulata ovunque il testo verrà letto da qualcuno, e gli identificatori del tuo codice restano in pace, così le sottolineature che rimangono valgono la pena di essere corrette.

## Cosa viene controllato

- **La prosa** nel testo semplice, in Markdown, HTML e Typst viene controllata per intero, tranne il codice, le destinazioni dei link e il markup.
- **Nel codice sorgente** vengono controllati solo i commenti e le stringhe letterali.
- **I formati di dati e configurazione** come JSON, YAML e TOML sono esclusi per impostazione predefinita. Includi o escludi qualsiasi tipo di file in **Impostazioni → Ortografia → Tipi di file**.

## Correggere una parola

- **Fai clic destro** su una parola segnalata per i suggerimenti, **Aggiungi al dizionario** o **Ignora**.
- **Lavora da tastiera** con **Ortografia: Errore successivo** e **Ortografia: Correggi la parola al cursore…** (`M-S-4` nella mappatura Emacs). Anche i comandi per aggiungere e ignorare sono nella palette.

## Dizionari

- **Inglese** (USA e Regno Unito), **spagnolo** e **francese** sono inclusi nell’app, senza nessuna libreria nativa da installare. Scegline uno per ogni file con **Ortografia: Imposta lingua…**, oppure imposta quello predefinito in **Impostazioni → Ortografia**.
- **Le tue parole** si trovano in `dictionary.txt`, conservate tra una sessione e l’altra.
- **Un dizionario tecnico** di oltre 2.000 termini, come `async`, `kubernetes` e `worktree`, evita che le parole della programmazione vengano segnalate, plurali e genitivi compresi.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Ortografia**. Consulta la [guida al controllo ortografico](/docs/languages/#spell-checking).
