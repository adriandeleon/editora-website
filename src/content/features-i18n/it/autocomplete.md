---
title: "Completamento automatico"
summary: "Completamento mentre scrivi: un popup per il codice (LSP + snippet) e testo fantasma inline per la prosa. Si richiama con <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Un popup di completamento che unisce i risultati del language server e gli snippet per il codice, e suggerimenti inline in testo fantasma per la prosa."
alt: "Un’illustrazione segnaposto di un editor, con righe di codice sbiadite e la parola Autocomplete"
source: "7988251ce0fe"
---

Il completamento ti risparmia tasti e la consultazione della documentazione: Editora suggerisce cosa viene dopo mentre scrivi, dal tuo language server e dagli snippet nel codice, e da un elenco di parole nella prosa.

- **Un solo popup nel codice** unisce i risultati del language server e gli snippet; Invio o Tab accetta.
- **L’elenco completo**: tutto ciò che il server offre viene elencato, quindi `os.` in Python mostra tutti i membri del modulo.
- **La documentazione accanto all’elenco** mostra la firma e la documentazione dell’elemento evidenziato, allargandosi per contenere una firma lunga.
- **Gli snippet** avviano una sessione di tab stop, così Tab passa da un campo da compilare all’altro.
- **Gli import arrivano da soli**: accettare un elemento Java aggiunge il suo import, e un solo annullamento li toglie entrambi.
- **Un server lento lo dice**: una riga come «Waiting for Pyright…» resta visibile finché non arriva la sua risposta.
- **Testo fantasma nella prosa** completa la parola che stai scrivendo nel testo semplice e in Markdown come suffisso attenuato; Tab lo accetta.

Il completamento compare mentre scrivi. Per richiederlo, premi `C-M-i` o `M-/` nella mappatura Emacs, oppure `Ctrl+Space` nelle altre.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Completamento codice**, dove parole, snippet e parole chiave Mermaid hanno ciascuno un interruttore. Consulta la [guida ai linguaggi](/docs/languages/#autocomplete).
