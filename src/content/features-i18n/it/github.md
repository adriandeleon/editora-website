---
title: "Integrazione con GitHub"
summary: "Rivedi le pull request con commenti sulle righe e file visti, invia revisioni, apri un file su GitHub alla riga del cursore e salta da un log di CI fallito alla riga. Usa la tua CLI <code>gh</code>, quindi Editora non gestisce mai un token."
description: "Rivedi le pull request con commenti sulle righe e file visti, invia revisioni, segui i controlli di CI e apri i log falliti alla riga, tramite la tua CLI gh."
alt: "La finestra strumenti GitHub con l’elenco delle pull request di un repository e le schede Issue ed Esecuzioni"
source: "0b47aedfe7bb"
---

Rivedi le pull request, segui la CI e salta a una riga che fallisce senza aprire un browser. Editora lavora tramite la [CLI `gh`](https://cli.github.com) con cui hai effettuato l’accesso, quindi non gestisce mai un token, e GitHub Enterprise funziona senza configurazioni aggiuntive.

## Rivedi le pull request

- **Leggi una pull request nell’editor.** **GitHub: Rivedi diff della pull request…** apre una scheda dei file modificati con la descrizione resa in Markdown e i conteggi `+` e `−` per file. Fai clic su un file per vederne il diff.
- **Scorri le modifiche** con `n` e `p` dentro qualsiasi diff di sola lettura, e segna ogni file come visto man mano, con i segni di GitHub stesso. **Modifiche dalla tua ultima revisione** mostra solo ciò che è nuovo.
- **Commenti sulle righe.** Il diff di un file mostra i thread di revisione sulle loro righe: leggili, rispondi, risolvili o riaprili, e scrivi in bozza i tuoi commenti o le modifiche suggerite.
- **Invia una revisione**, per approvare, richiedere modifiche o commentare, con **GitHub: Invia la revisione…**. Le tue bozze partono con essa come commenti sulle righe.
- **Fai il checkout di una pull request** per lavorarci in locale.

## Apri e condividi

- **Crea una pull request** dai commit del branch e dal modello del repository, con un selettore del branch di base e la proposta di fare prima il push del branch.
- **Apri il file corrente su GitHub** alla riga del cursore.

## Trova ciò che ti serve

- **Un’unica finestra strumenti** per pull request, issue ed esecuzioni di Actions (`M-g p` nella mappatura Emacs). Un’unica casella di filtro corrisponde a qualsiasi cosa mostri una riga, quindi sia `42` sia `#42` trovano la PR 42.
- **Restringi gli elenchi** per stato, come aperte, chiuse o unite, o ai tuoi elementi, e caricane altri su richiesta.

## Segui la CI

- **I controlli di CI nella barra di stato** per la pull request del branch corrente, aggiornati mentre i controlli girano, con un elenco dei controlli e i loro log a un clic di distanza.
- **I log falliti si aprono alla riga.** Il log di un’esecuzione fallita si apre nella console Output con stack frame cliccabili mappati sul tuo checkout locale.
- **Una trascrizione** dei comandi `gh` eseguiti da Editora, con codici di uscita e durate, si trova nella scheda GitHub della console.

Non compare nulla finché il supporto Git non è attivo, `gh` non ha effettuato l’accesso e il repository non ha una pull request, una issue o un’esecuzione di workflow aperta.

**Attiva per impostazione predefinita.** Disattivala in **Impostazioni → Controllo versione → GitHub**. Consulta la [guida a GitHub](/docs/github/).
