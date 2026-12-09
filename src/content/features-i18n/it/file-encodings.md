---
title: "Codifiche dei file"
summary: "Riapri un file nella codifica in cui è davvero scritto, oppure salvalo in un’altra: Shift_JIS, GBK, windows-1251 e ogni altra codifica che il JDK conosce. La scelta viene ricordata per ogni file."
description: "Riapri un file nella codifica in cui è davvero scritto, o salvalo in un’altra, da Shift_JIS a windows-1251. La scelta viene ricordata per ogni file."
alt: "Un file di testo Shift_JIS aperto come ISO-8859-1, con la codifica mostrata nel colore di avviso nella barra di stato e Riapri con codifica filtrato su Shift_JIS"
source: "a393e3a79d54"
---

---
---
Apri un file nella codifica in cui è stato davvero scritto, o salvalo in quella che un altro strumento si aspetta, senza perdere un byte per strada. Editora legge UTF-8 a meno che un byte-order mark o il [`.editorconfig`](/features/editorconfig/) non dica altrimenti, e un file che non è UTF-8 valido si apre comunque mantenendo ogni byte, con la codifica mostrata nel colore di avviso nella barra di stato perché è un’ipotesi.

Fai clic sulla codifica nella barra di stato, oppure usa la palette:

- **Buffer: Riapri con codifica…** rilegge il file nella codifica che scegli. Se i byte non sono validi in quella codifica, non cambia nulla e la barra di stato indica il primo punto in cui ha fallito.
- **Buffer: Salva con codifica…** scrive il file in un’altra codifica a partire dal salvataggio successivo. Il testo che quella codifica non può contenere viene rifiutato, indicando il carattere e la sua riga, invece di essere scritto come punti interrogativi.
- **Tutte le codifiche che il runtime conosce**: le più comuni vengono prima, raggruppate per sistema di scrittura, da Shift_JIS e GBK a windows-1251, e l’elenco è lo stesso su ogni sistema.
- **Ricordata per ogni file**: la scelta resta dopo un riavvio e una rinomina, e funziona su un [host remoto](/features/remote-sftp/), dove `.editorconfig` non viene letto.
- **Sicura**: prima di riaprire viene chiesta conferma per le modifiche non salvate, e la Cronologia locale ne conserva una copia.

Consulta la [guida alle codifiche dei file](/docs/workspace/#file-encodings).
