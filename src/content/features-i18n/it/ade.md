---
title: "ADE: sessioni degli agenti"
summary: "Un secondo tipo di finestra, costruito intorno alle sessioni degli agenti: più sessioni insieme nei tuoi progetti, ognuna nel proprio worktree Git, con piano, diff, terminale e test accanto alla trascrizione."
description: "Una finestra per le sessioni degli agenti: più sessioni insieme, ognuna nel proprio worktree Git, con piano, diff, terminale e test accanto alla trascrizione."
alt: "La finestra ADE: un elenco di sessioni degli agenti, la trascrizione della sessione aperta e il suo piano in un pannello laterale"
source: "f657be100fde"
---

L’**ADE** (ambiente di sviluppo agentico) è un secondo tipo di finestra di Editora, per quando l’agente fa il lavoro e tu guardi, rispondi e rivedi. Esegue gli stessi agenti del [pannello Agente IA](/features/ai/), sulle stesse sessioni, quindi puoi passare dall’uno all’altro.

## Più sessioni insieme

- **Un solo elenco per tutti i progetti.** La barra laterale mostra quali sessioni stanno lavorando, ti aspettano o hanno finito.
- **Un worktree ciascuna.** In un repository Git, una nuova sessione lavora di norma su un ramo proprio, lontano dai tuoi file e dalle altre sessioni.
- **Parti da una issue.** Scegline una di GitHub o GitLab e il suo testo accompagna il primo prompt.

## Tutto accanto alla trascrizione

- **I pannelli laterali** mostrano il piano, il diff, un terminale, i file, le esecuzioni e i test, i problemi, la pull request, un’anteprima del browser, Git e il debugger.
- **Verificato o no.** Un turno che ha modificato del codice dice se l’agente ha eseguito un controllo dopo la sua ultima modifica.

## Il controllo resta a te

- **Prima chiede.** Con Claude Code e l’agente di Editora, pubblicare un pacchetto, fare un deploy o il push di un ramo diverso da quello della sessione attende la tua risposta in ogni modalità.
- **Torna indietro.** **Riavvolgi fin qui…** riporta i file a com’erano prima di un prompt. In un repository Git sono compresi i file modificati da un comando della shell.
- **Rivedi prima di unire.** Con **Revisione IA** un secondo agente, in sola lettura, commenta le modifiche. **Auto-fix**, una volta attivato, risponde ai controlli falliti, ai conflitti e ai commenti di revisione della pull request.

**In alfa, e inattivo finché non attivi l’IA.** Aprilo con **Finestra: Apri ADE** o `editora --ade`. Consulta la [guida all’ADE](/docs/ade/#before-you-start).
