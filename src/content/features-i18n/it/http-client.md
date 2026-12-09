---
title: "Client HTTP"
summary: "Esegui richieste <code>.http</code> / <code>.rest</code> da un ▶ nel margine o con un tasto, con ambienti, variabili, concatenazione delle richieste e una vista della risposta che mostra esattamente cosa è stato inviato. Basato sul client HTTP del JDK."
description: "Esegui richieste .http e .rest dall’editor o con editora http dalla riga di comando, con ambienti, variabili, concatenazione e test."
alt: "Un file .http con due richieste e uno script di test, accanto alla risposta JSON di un 200 OK"
source: "a5d70c7cdf38"
---

---
---
Prova un’API senza uscire dall’editor. Scrivi le richieste in un file `.http` o `.rest`, inviane una con il ▶ verde accanto, e leggi la risposta vicino alla richiesta che l’ha prodotta. Nient’altro da installare.

**HTTP: Esegui la richiesta al cursore** è `C-c C-c` nella mappatura Emacs e `Ctrl+Alt+R` nelle altre mappature (consulta le [scorciatoie da tastiera](/keybindings/) per macOS). **HTTP: Esegui tutte le richieste del file** è `C-c C-r` nella mappatura Emacs.

## Scrivi le richieste

- **Il formato di richiesta HTTP di JetBrains**, con le richieste separate da `###`, più parte della sintassi di VS Code REST Client.
- **Variabili e ambienti**: `{{name}}` viene dal file, da un ambiente `http-client.env.json` scelto dal selettore Env, da un file `.env` o da un valore dinamico come `{{$uuid}}`.
- **Concatenazione**: una richiesta legge un valore da una risposta precedente, così un accesso passa il token alla chiamata successiva.
- **Corpi e autenticazione**: corpi multipart e da file, e forme abbreviate per Basic e Digest.
- **Aiuto mentre scrivi**: `{{` propone le variabili disponibili, e una variabile sconosciuta viene sottolineata, con una correzione che passa a un ambiente che la definisce.

## Verifica la risposta

- **Le righe `# @assert`** controllano lo stato, un header o un valore JSON senza scrivere codice.
- **I gestori di risposta JavaScript** eseguono script `client.test(…)` in stile JetBrains con il tuo Node.js.
- **Gli script pre-richiesta** firmano una richiesta o ne impostano le variabili prima dell’invio.
- **Cartelle attendibili**: gli script girano, e le richieste leggono il tuo ambiente, solo nelle cartelle che consideri attendibili, o dopo il tuo consenso.

## Leggi la risposta

- **Accanto alla richiesta**: la risposta si apre come anteprima del file `.http`, con stato, tempo e dimensione nella sua intestazione.
- **Le schede** contengono il corpo, formattato ed evidenziato, le intestazioni, i risultati dei test, la richiesta esattamente come è stata inviata e gli avvisi.
- **Risultati su ogni riga di richiesta**, come `200 OK · 83 ms · ✗ 1 of 3 tests`, e un messaggio chiaro quando non c’è stata risposta.
- **Cronologia**: vengono conservate le ultime 10 risposte di ogni file, con gli header delle credenziali mascherati.
- **cURL**: **HTTP: Copia la richiesta come cURL** dà un comando sicuro da incollare, e **HTTP: Importa cURL dagli appunti** prende ciò che hai copiato da un browser.

## Esegui dalla riga di comando

`editora http` (`editora-cli http` su Windows) esegue in ordine tutte le richieste di un file, con la stessa concatenazione, gli stessi controlli e gli stessi gestori, per la CI e gli script. Accetta un ambiente e delle variabili, scrive un report JUnit XML con `--report`, ed esce con 1 quando una richiesta o un test fallisce. `editora http --help` elenca tutte le opzioni.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Web**. Consulta la [guida al client HTTP](/docs/http-client/#writing-requests).
