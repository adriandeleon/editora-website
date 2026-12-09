---
title: "Commentare e decommentare"
summary: "Un solo tasto commenta o decommenta la riga o la selezione con la sintassi del linguaggio: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> e così via."
description: "Un solo tasto commenta o decommenta la riga o la selezione con la sintassi del linguaggio, mantiene l’indentazione e non tocca mai una riga shebang."
alt: "Un metodo Java commentato con un unico commento di blocco, con le righe evidenziate"
source: "ff4ceaa7b5da"
---

Commenta una riga o un blocco con un solo tasto, in qualunque linguaggio tu stia usando, e premilo di nuovo per riavere il codice.

- **Un solo tasto** per tutti i linguaggi: **Modifica: Attiva/disattiva commento** è `M-;` nella mappatura Emacs e `Ctrl+/` nelle altre mappature (`Cmd+/` su macOS).
- **La sintassi giusta**: `//` e `/* */` in Java e nei linguaggi simili al C, `#` in Python, shell e YAML, `<!-- -->` in HTML, XML e Markdown, `--` in SQL, e così via.
- **Righe o blocchi.** Una singola riga riceve un commento di riga e una selezione di più righe un commento di blocco, o la forma che il linguaggio prevede.
- **Marcatori ordinati.** L’indentazione viene mantenuta, e i marcatori di più righe si allineano in un’unica colonna.
- **Gli script restano eseguibili.** Una riga shebang `#!` non viene mai commentata, e un here-document della shell resta intatto a meno che tu non selezioni la riga che lo apre.
- **Segue il file.** In un file INI come `setup.cfg`, il carattere di commento è quello che usa il file.

Consulta la [guida ai commenti](/docs/editing/#comments).
