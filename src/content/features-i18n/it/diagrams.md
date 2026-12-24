---
title: "Diagrammi come codice"
summary: "Un’anteprima a 3 modalità per i file Graphviz DOT (<code>.dot</code>/<code>.gv</code>) e PlantUML (<code>.puml</code>) tramite le CLI <code>dot</code> / <code>plantuml</code>, con esportazione in SVG / PNG / PDF."
description: "I file Graphviz DOT e PlantUML hanno le viste Editor, Diviso e Anteprima, disegnate da dot e plantuml, con esportazione in SVG, PNG e PDF."
alt: "Un file Graphviz DOT nella vista Diviso, con il grafo disegnato accanto al sorgente"
source: "1259d8e59451"
---

Tieni i diagrammi di architettura e UML come testo semplice nel repository, e guardali disegnati accanto al sorgente mentre lo modifichi.

- **Graphviz e PlantUML.** I file `.dot` e `.gv` e i file `.puml` e `.plantuml` hanno le viste Editor, Diviso e Anteprima, disegnate dagli strumenti `dot` e `plantuml`.
- **Rapidi da ridisegnare.** Un diagramma non modificato non viene ridisegnato, e lo zoom ridimensiona l’immagine.
- **Esporta** un diagramma in SVG, PNG o PDF con **Diagramma: Esporta (SVG/PNG/PDF)**, oppure stampalo.
- **Sicuri da aprire.** PlantUML gira in una sandbox, quindi un diagramma non può includere file locali o URL.

Non compare nulla finché gli strumenti non vengono trovati. Installali con il tuo package manager, per esempio `brew install graphviz plantuml`; **Impostazioni → Diagrammi** mostra se ciascuno viene trovato.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Diagrammi**. Consulta la [guida ai diagrammi](/docs/diagrams/).
