---
title: "Recupero dopo arresto anomalo"
summary: "Le modifiche non salvate, compresi i buffer senza titolo, vengono conservate mentre lavori e riproposte all’avvio successivo se Editora non si è chiuso normalmente. Il ripristino non scrive mai nei tuoi file."
description: "Editora conserva una copia di recupero delle modifiche non salvate, buffer senza titolo compresi, e le ripropone come schede non salvate dopo un arresto anomalo."
alt: "Impostazioni → Area di lavoro con «Conserva una copia di recupero delle modifiche non salvate» attivato"
source: "5febfd908b4e"
---

---
---
Editora conserva una copia di recupero di ogni buffer con modifiche non salvate, compresi quelli senza titolo, in ogni finestra. Le copie si trovano nella cartella di configurazione e vengono scritte mentre lavori.

Se Editora non si è chiuso normalmente (un arresto anomalo, un kill, un logout, un’interruzione di corrente), all’avvio successivo ti ripropone le modifiche.

- Il ripristino apre il testo in **schede non salvate**. Non scrive mai nei tuoi file, quindi decidi tu cosa salvare.
- Un file che nel frattempo è cambiato su disco viene segnalato.
- Una copia viene rimossa quando salvi, ripristini o chiudi il buffer.
- Se un refactoring che sposta o elimina file viene interrotto, alla successiva apertura del progetto Editora propone di rimettere a posto i file.

I buffer oltre circa 16,8 milioni di caratteri non sono coperti. **File: Recupera modifiche non salvate…** mostra cosa viene conservato.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Area di lavoro** (**Conserva una copia di recupero delle modifiche non salvate**) o con **Vista: Attiva/disattiva recupero dopo arresto anomalo**. Consulta la [guida al recupero dopo arresto anomalo](/docs/undo-history/#crash-recovery).
