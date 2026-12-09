---
title: "Cerca ovunque"
summary: "Un unico selettore per <strong>comandi, file e simboli</strong>. Digita il nome della cosa invece di scegliere prima in quale ricerca si trova. Un prefisso <code>&gt;</code>, <code>#</code> o <code>@</code> restringe il campo quando lo sai già."
description: "Un unico selettore per comandi, file del progetto e simboli, raggruppati per origine. Un prefisso > (comandi), # (file) o @ (simboli) lo restringe a un solo tipo."
alt: "Cerca ovunque per \"theme\", con file e simboli corrispondenti in gruppi separati"
source: "ef9ed9d1cad6"
---

Ogni altro selettore ti chiede di decidere che tipo di cosa vuoi prima di poterne digitare il nome. Cerca ovunque salta questo passaggio: digita il nome, e comandi, file del progetto e simboli vengono cercati insieme.

- **Aprilo**: `M-S-x` nella mappatura Emacs, `Ctrl+Shift+E` nelle altre (`Cmd+Shift+E` su macOS).
- **Restringi quando sai cosa cerchi**: inizia con `>` per i soli comandi, `#` per i soli file o `@` per i soli simboli.
- **Risultati raggruppati**: comandi, file e simboli hanno ciascuno il proprio gruppo e una giusta quota di righe, così migliaia di simboli non spingono mai fuori dall’elenco l’unico comando che volevi.
- **Prima il gruppo migliore**: i gruppi sono ordinati in base alla loro corrispondenza migliore, non a quante corrispondenze hanno.
- **Insegna come la palette**: una ricerca vuota elenca tutti i comandi, il comando di una funzione disattivata appare in grigio con l’impostazione che la attiva, e la descrizione della riga evidenziata sta sotto l’elenco.
- **Nessun server necessario**: i simboli arrivano dall’[indice dei simboli del progetto](/features/code-navigation/) di Editora, quindi funzionano senza nessun language server installato.
- **Una sola combinazione per tutto**: **La scorciatoia della palette apre Cerca ovunque** in **Impostazioni → Interfaccia → Selettori** assegna a Cerca ovunque la combinazione di tasti della palette.

In un [progetto remoto](/features/remote-sftp/) elenca i file dell’host e non ha simboli.

Consulta la [guida alla navigazione](/docs/navigation/#search-everywhere).
