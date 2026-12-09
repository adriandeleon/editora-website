---
title: "Visualizzatore di log del server"
summary: "Apri un file di log, un log <code>.gz</code> o un flusso in tempo reale da Docker, Kubernetes, journald o SSH per avere evidenziazione per gravità, Segui, filtri per livello, pattern e ora, un riepilogo e log uniti in ordine di tempo."
description: "Una modalità per i log con colori per gravità, Segui, filtri per livello, pattern e ora, riepiloghi, log uniti e flussi in tempo reale da Docker, Kubernetes o SSH."
alt: "Un file .log in modalità Visualizzazione con i livelli colorati, una casella di filtro e lo stack trace di un errore evidenziato"
source: "7fa64aafbb58"
---

---
---
Editora legge i log del server come record, non come righe: ogni livello nel suo colore, le nuove righe che arrivano mentre vengono scritte e filtri che riducono un log lungo alla parte che conta. I file `.log` si aprono in questo modo, così come i log ruotati, `catalina.out`, `syslog` e i file il cui contenuto sembra un log.

## Leggilo

- **Colori per gravità** segnano FATAL, ERROR, WARN, INFO, DEBUG e TRACE nel testo e in una barra lungo il bordo sinistro, per i formati comuni di Java, syslog, server web, .NET e JSON.
- **Avvisi ed errori sulla barra di scorrimento**, in ambra e in rosso; passa il mouse per leggerne uno, fai clic per andarci.
- **I log compressi** come `app.log.2.gz` si aprono direttamente.

## Seguilo in tempo reale

- **Segui** mostra le nuove righe man mano che il file cresce, come `tail -f`, e continua anche quando il log viene ruotato. Attivalo e disattivalo con `C-c C-l t` nella mappatura Emacs, `Ctrl+Alt+Shift+L` nelle altre (`Cmd+Option+Shift+L` su macOS).
- **I log molto grandi** si aprono dalla fine, così le righe più recenti sono subito lì.
- **Log: apri flusso di log…** segue `docker logs -f`, `kubectl logs -f`, `journalctl -f`, un file via SSH o qualsiasi comando, con gli stessi filtri.

## Restringi il campo

- **I filtri per livello e pattern** tengono solo ciò che vuoi, mentre digiti. `C-c C-l f` nella mappatura Emacs porta il focus su di essi, `Ctrl+Alt+Shift+F` nelle altre (`Cmd+Option+Shift+F` su macOS).
- **Nascondi** elimina i record che non vuoi mai vedere, come i controlli di stato.
- **Record interi**: una riga trovata porta con sé il suo stack trace, le righe mantengono i loro numeri reali e la barra conta ciò che è visibile.
- **Orari**: **Log: vai all’ora…** salta a un momento preciso e **Log: filtra per ora…** tiene i record compresi tra due orari.
- **Filtri ricordati**: un log si apre con i filtri che ci avevi lasciato.

## Dagli un senso

- **Log: riepiloga** riporta i livelli, i record nel tempo, i messaggi più frequenti e i silenzi più lunghi.
- **Log: unisci log…** apre più log come uno solo, nell’ordine in cui i loro record sono stati scritti.

I log si aprono in modalità Visualizzazione, in sola lettura con un banner **Attiva modifica**, e Segui continua a mostrare le nuove righe.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Editor → Log**. Consulta la [guida al visualizzatore di log del server](/docs/log-viewer/).
