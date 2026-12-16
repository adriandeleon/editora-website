---
title: "Segnalibri e note"
summary: "Segnalibri per tornare in un punto e Note personali in Markdown sul codice, entrambi conservati fuori dai tuoi file sorgente ed elencati in tutto il progetto."
description: "Segnalibri di riga con un indicatore nel margine e note personali in Markdown su parole, righe, intervalli, file e cartelle, conservate fuori dai tuoi file sorgente."
alt: "La finestra Nota personale sopra un file Java, con gli indicatori dei segnalibri nel margine"
source: "63e45b21ef3b"
---

Segna i punti in cui vuoi tornare e prendi appunti sul codice senza scriverli nel file. Entrambi seguono il codice mentre cambia e appartengono al [progetto](/features/projects/) in cui ti trovi.

## Segnalibri

- **Attiva o disattiva** un segnalibro su una riga con `C-c m` nella mappatura Emacs, oppure con **Aggiungi segnalibro / Rimuovi segnalibro** nel menu contestuale dell’editor. Un indicatore nel margine lo mostra, e può avere una breve nota.
- **Salta** con `C-c ]` e `C-c [` all’interno di un file, oppure con `M-g b` per sceglierne uno da qualsiasi file. Le altre mappature hanno **Segnalibri: Vai a…** nella palette.
- **Mnemonici**: **Segnalibri: Assegna mnemonico** dà a un segnalibro un carattere, e ogni cifra ha un comando che puoi associare a un singolo tasto.
- **La finestra Segnalibri** li elenca per tutti i file nell’ordine che scegli tu, trascinandoli o con Alt+Su e Alt+Giù.

## Note personali

- **Aggiungi una nota** a una parola, una riga, un intervallo, un file o una cartella con `C-c n` nella mappatura Emacs, oppure con **Aggiungi nota personale** nel menu contestuale.
- **Fuori dal file**, così le note funzionano su codice di sola lettura, generato o condiviso, e per il contesto che non ha posto nel sorgente.
- **Markdown**: un tratto annotato è colorato, e passandoci sopra con il mouse si vede la nota formattata.
- **Seguono il codice** attraverso modifiche, rinomine e cambiamenti esterni.
- **Ritrovale** con `M-g n` nella mappatura Emacs, con **Cerca note** o con la finestra Note personali. Le note sulle cartelle compaiono come tooltip nell’albero Progetto.
- **Risolvi** una nota con **Attiva/disattiva nota risolta** quando hai finito, o riaprila allo stesso modo.
- **Nella [Mappa del progetto](/features/project-map/)**, le note stanno accanto alle righe delle schede a cui appartengono.

**Attive per impostazione predefinita.** Disattiva le Note personali in **Impostazioni → Area di lavoro → Funzionalità** (**Attiva note personali**). Consulta la [guida a segnalibri e note](/docs/bookmarks-notes/).
