---
title: "Un nucleo basato sui comandi"
summary: "Ogni azione è un comando registrato, associato a una combinazione di tasti o raggiungibile con una ricerca <kbd>M-x</kbd>. Ci sono oltre 1.600 comandi e nessuna azione nascosta."
description: "Ogni azione di Editora è un comando registrato con id, titolo e descrizione: oltre 1.600, a una ricerca M-x di distanza, associabili a qualsiasi tasto."
alt: "La palette dei comandi filtrata per \"git\", con l’elenco dei comandi Git e la descrizione di quello evidenziato"
source: "b3c561305a2a"
---

Editora non ha azioni nascoste. Ogni funzione (salvare, attivare un segnalibro, avviare il debugger, cambiare tema) è un comando registrato con un id e un titolo. Su questo registro si basano quattro cose:

- La **palette dei comandi** (`M-x`) cerca in modo approssimato tra tutti gli oltre 1.600 comandi, ciascuno con una descrizione di una riga. Un comando si trova anche con la prima parte del suo id, quindi «markdown table» trova i comandi `Table: …`.
- Le **scorciatoie da tastiera** sono una mappa da una combinazione di tasti a un id di comando, quindi qualsiasi cosa può essere associata o riassociata.
- I **pulsanti della barra degli strumenti** eseguono gli stessi comandi, così interfaccia e tastiera non divergono mai.
- La **[barra dei menu](/features/menu-bar/)** è una vista selezionata dello stesso registro, quindi ogni voce mostra la sua scorciatoia attuale e non può mai nominare un’azione che non esiste.

Se sai descriverlo, lo trovi digitando poche lettere. Nella palette, il tasto della documentazione (`C-h` nella mappatura Emacs; nelle altre lo indica la riga dei suggerimenti) apre la pagina del comando evidenziato nella guida utente inclusa in Editora, quella che apre **Aiuto ▸ Documentazione**: la guida della versione che usi, leggibile offline. Sfoglia l’[elenco completo dei comandi](/commands/).

Consulta la [guida alla navigazione](/docs/navigation/#command-palette).
