---
title: "Sincronizzazione delle impostazioni"
summary: "Mantiene uguali su ogni computer i tuoi snippet, abbreviazioni, modelli, dizionario personale e scorciatoie, tramite un repository Git privato di tua proprietà. Disattivata per impostazione predefinita."
description: "Sincronizza snippet, abbreviazioni, modelli, dizionario e scorciatoie tra computer con un repository Git privato tuo. Disattivata per impostazione predefinita."
alt: "Impostazioni → Sincronizzazione con un URL di repository, i pulsanti Connetti e Crea su GitHub, e cosa sincronizzare"
source: "1931ab47d173"
---

Crea uno snippet sul portatile e ritrovalo sul fisso. Non c’è nessun account o server di Editora: la sincronizzazione passa per un repository Git privato di tua proprietà e accede con le tue credenziali Git.

## Configurala

- **Connetti** in **Impostazioni → Sincronizzazione** incollando l’URL del repository, oppure usa **Crea su GitHub…** quando `gh` ha effettuato l’accesso. Connetti mostra prima cosa porterebbe il repository.
- **Le tue credenziali.** La sincronizzazione usa il tuo credential helper Git o la tua chiave SSH, ed Editora non vede mai un token. Un URL di repository che contiene una password o un token viene rifiutato.
- **Più account GitHub.** La sincronizzazione trova l’account `gh` che può leggere il repository e continua a usarlo anche dopo `gh auth switch`.

## Quando sincronizza

- **Da sola** dopo l’avvio, poco dopo che hai cambiato qualcosa e ogni 15 minuti. Le sincronizzazioni automatiche non chiedono mai nulla.
- **A richiesta** con **Sincronizzazione impostazioni: Sincronizza ora**. Puoi annullare una sincronizzazione in corso finché non inizia a scrivere file su questo computer.

## Quando due computer non sono d’accordo

- **Voce per voce.** Due computer che hanno aggiunto ciascuno uno snippet li tengono entrambi. Se la stessa voce è cambiata su tutti e due, quello che sincronizza mantiene la sua versione e l’altra resta nella cronologia del repository.
- **Prima i backup.** I file che una sincronizzazione sostituisce vengono copiati in una cartella di backup nella directory di configurazione.
- **Errori in bella vista.** Una sincronizzazione che fallisce mostra "Sinc. ⚠" nella barra di stato, e la pagina Sincronizzazione mostra un’etichetta Connesso, Non connesso o La sincronizzazione non riesce, e spiega perché Connetti è stato rifiutato.

## Cosa resta su ogni computer

Le scorciatoie che hai cambiato si sincronizzano per ogni mappatura dei tasti, ma quale mappatura usa ogni computer no. Le altre preferenze in `settings.json`, le macro e i temi restano locali.

**Disattivata per impostazione predefinita.** Attivala in **Impostazioni → Sincronizzazione** collegando un repository. Consulta la [guida alla sincronizzazione delle impostazioni](/docs/settings-sync/#setting-it-up).
