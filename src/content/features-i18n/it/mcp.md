---
title: "Server MCP"
summary: "Permette a un agente IA come Claude Code di leggere ciò che è aperto in Editora, proporre modifiche che accetti o rifiuti e partecipare alla revisione del codice. Solo loopback, chiede prima di agire, disattivato per impostazione predefinita."
description: "Un server MCP solo loopback in Editora: agenti come Claude Code leggono lo stato dell’editor, propongono modifiche, eseguono comandi approvati e lasciano commenti."
alt: "Impostazioni → Server MCP con il server MCP loopback attivato"
source: "029d5cc9d37d"
---

Il server MCP permette a un agente IA come Claude Code di lavorare con l’editor che hai aperto. L’agente vede i tuoi file, i problemi e lo stato Git, e agisce tramite i comandi di Editora stesso, dove puoi vedere e annullare ciò che fa.

## Configura una volta

- **Un comando per Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Trova da solo l’editor in esecuzione e continua a funzionare dopo il riavvio di Editora. **Copia comando di connessione** in **Impostazioni → Server MCP** copia la riga.
- **Claude Desktop** installa gli strumenti di Editora da un’estensione, e un plugin di Claude Code aggiunge skill di revisione e comandi slash.

## Cosa può fare un agente

- **Leggere lo stato in tempo reale**: i file aperti con il testo non salvato, la selezione, la diagnostica, i simboli, le definizioni, i riferimenti e l’hover, lo stato Git, la Cronologia locale, i risultati dei test e il debugger in pausa.
- **Osservare le risorse**: viene avvisato quando un file si apre o si chiude e quando uno osservato cambia.
- **Proporre modifiche**: una modifica si apre come diff con la motivazione dell’agente, e tu la accetti, la cambi o la rifiuti.
- **Eseguire comandi che approvi**: per ogni comando che esegue ti viene chiesto prima, con **Consenti sempre** per quelli di cui ti fidi.
- **Partecipare alla revisione del codice**: elencare le discussioni di revisione, lasciare osservazioni sulle righe, rispondere e risolvere ciò che ha corretto.
- **Refactoring e debug**: rinominare un simbolo, applicare una correzione rapida o formattare tramite il server di linguaggio, ed eseguire un test fallito nel debugger.

## Resta nelle tue mani

- **Chiedere è il comportamento predefinito.** Le modifiche vengono proposte e per i comandi viene chiesto prima, anche sulle installazioni precedenti a questa novità. Un agente non può disattivare né l’una né l’altra cosa.
- **Annulla ciò che ha fatto.** **Agente: Rivedi le modifiche** mostra cosa ha cambiato una serie di modifiche dell’agente, e **Annulla il turno** le ripristina.
- **Solo su questo computer.** Il server ascolta in loopback, richiede un token e rifiuta le richieste dalle pagine web.
- **Lontano dai luoghi privati.** Le modifiche non toccano la cartella di configurazione di Editora, la cartella `.editora/` di un progetto e le cartelle di controllo versione come `.git/`, e nessuno strumento legge un file cifrato.

**Disattivato per impostazione predefinita.** Attivalo in **Impostazioni → Server MCP** o con **Vista: Attiva/disattiva il server MCP**, e accetta l’avviso di sicurezza. Consulta la [guida al server MCP](/docs/mcp/#enabling-and-connecting).
