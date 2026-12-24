---
title: "Doctor"
summary: "Una schermata sullo stato di ogni strumento esterno che Editora usa: cosa ha trovato, quale versione e dove. I problemi vengono per primi, con un pulsante <strong>Installa…</strong> o <strong>Attiva</strong> dove Editora può risolverli."
description: "Doctor controlla ogni strumento esterno che Editora può usare, mostra cosa ha trovato, la versione e il percorso, e installa o attiva ciò che ti serve."
alt: "Doctor che elenca come trovati Git, la GitHub CLI, ripgrep e gli strumenti per i diagrammi, con le loro versioni"
source: "c635359f6222"
---

Editora usa gli strumenti installati sulla tua macchina invece di includerne copie proprie. Doctor mostra in un’unica scheda cosa ha trovato, quale versione è e dove si trova, e ti aiuta a sistemare ciò che manca.

Aprilo con **Vista: Doctor** dal menu **Strumenti** o dalla palette, dalla pagina di benvenuto, o dal pulsante **Apri Doctor** nel registro messaggi.

## Cosa controlla

Doctor controlla Git e la GitHub CLI, ripgrep, GnuPG, gli strumenti di anteprima e per i diagrammi, ogni language server che hai attivato, i formattatori e i linter, ogni adattatore di debug, gli interpreti usati da Esegui, gli strumenti di build, il provider e l’agente IA, il motore dei container e WSL, e qualsiasi plugin che non si è caricato. Le righe sono raggruppate per area, e un’area in cui è tutto a posto si riduce a una riga.

## Conta solo ciò che usi

- **Prima i problemi.** **Da sistemare** in cima raccoglie ciò che manca e ciò che è stato trovato ma non è ancora utilizzabile, come un `gh` senza accesso effettuato o un JDK troppo vecchio per eseguire un file.
- **Nessun falso allarme.** Uno strumento mancante conta solo quando la finestra ne ha bisogno: è aperto un file di quel linguaggio, il progetto contiene il file che identifica lo strumento, come `pom.xml` o `go.mod`, o ne hai impostato il comando. Altrimenti la riga dice **Non installato**.
- **Sempre aggiornato.** Ogni controllo interroga di nuovo la macchina, e l’intestazione dice quando è stato eseguito. In un progetto su un host SSH, in WSL o in un container, l’intestazione indica che le righe descrivono questo computer.

## Sistemalo dalla riga

- **Installa…** scarica lo strumento, **Attiva** accende una funzione disattivata, **Come installare** spiega i passaggi dove Editora non può farlo, e **Impostazioni…** apre la pagina che lo configura.
- **Installa aggiornamento…** compare quando un server che Editora installa a una release testata è più vecchio di quella release.
- **Cerca versioni più recenti** cerca le ultime release degli altri strumenti, solo quando ci fai clic, e le elenca sotto **Aggiornamenti disponibili**.
- **Copia rapporto** copia negli appunti l’intero rapporto, con la versione di Editora, il sistema operativo e Java, per una segnalazione di bug.

Consulta la [guida a Doctor](/docs/doctor/#reading-the-report).
