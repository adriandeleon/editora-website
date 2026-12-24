---
title: "Plugin"
summary: "Estendi l’editor con comandi, finestre strumenti e integrazioni. Installa dal registro firmato integrato, oppure scrivine uno tuo (in Java o con un semplice manifest)."
description: "Aggiungi comandi, scorciatoie e finestre strumenti con plugin scritti in Java o dichiarati in un manifest, installati da un registro firmato dopo il tuo consenso."
alt: "Il selettore Sfoglia plugin con i plugin del registro, le loro versioni e descrizioni"
source: "98988844078a"
---

I plugin estendono Editora senza doverne fare un fork. Un plugin aggiunge comandi, scorciatoie, finestre strumenti, voci del menu dell’editor e segmenti della barra di stato.

- **Scrivine uno in Java** su una piccola API, oppure **dichiaralo** in un manifest `plugin.json` con cartelle di snippet e modelli.
- **Installa dal registro** con **Plugin: Sfoglia plugin**. L’indice del registro è firmato, e ogni download viene verificato con il suo hash SHA-256. Sfoglialo sul web nel [catalogo dei plugin](/plugins/).
- **Installa da un file** con **Plugin: Installa da file…** per un `.zip` locale.

## Il controllo resta a te

I plugin non sono in sandbox, quindi installa solo quelli di cui ti fidi. Editora ti aiuta a decidere:

- **Chiede prima.** La finestra di consenso elenca il codice di un plugin, i comandi esterni che esegue e le combinazioni di tasti che sostituisce. Non viene installato nulla finché non sei d’accordo.
- **Chiede di nuovo** quando un aggiornamento cambia il codice, i comandi o le combinazioni che avevi accettato.
- **I comandi integrati restano al sicuro.** I comandi di un plugin vivono nel suo namespace, quindi non può sostituire un comando integrato.
- **I problemi sono facili da escludere.** Avvia con `--disable-plugins` per una sessione senza plugin, e [Doctor](/features/doctor/) elenca un plugin che non si è caricato o avviato, o che si è avviato lentamente.

**Disattivato per impostazione predefinita.** Attivalo in **Impostazioni → Plugin**. Consulta la [guida ai plugin](/docs/plugins/#installing).
