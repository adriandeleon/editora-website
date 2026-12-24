---
title: "Assistenza IA"
summary: "Azioni IA immediate (spiegazione, riscrittura, messaggio di commit, completamento inline) e un agente di programmazione integrato tramite ACP. Anthropic, Codex o un modello locale. Disattivata per impostazione predefinita."
description: "Azioni IA opzionali (spiegazione, riscrittura, messaggi di commit, completamento inline) e un agente ACP, con Anthropic, Codex o un modello locale. Disattivate di default."
alt: "Impostazioni → Agente IA con l’agente attivo, Claude Code come client attivo e il contesto dell’editor incluso nei prompt"
source: "0830f1befd47"
---

In Editora l’IA non si fa notare finché non la chiami: azioni rapide sul codice che hai davanti, oppure un agente di programmazione le cui modifiche aspettano la tua revisione.

## Azioni rapide

- **IA: Genera messaggio di commit** scrive un messaggio a partire dal diff in stage nella finestra Commit.
- **IA: Spiega selezione** spiega il codice selezionato in un buffer Markdown tutto suo.
- **IA: Riscrivi selezione…** riscrive la selezione secondo le tue istruzioni, come un’unica modifica annullabile.
- **Completamento inline** mostra un suggerimento attenuato di una riga al cursore dopo una pausa nella digitazione, e Tab lo accetta. Ha un interruttore tutto suo e un modello veloce dedicato.

## Un agente di programmazione accanto al tuo codice

- **Scegli tu l’agente.** Claude Code è quello predefinito, e funzionano anche Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code e OpenCode, tramite l’[Agent Client Protocol](https://agentclientprotocol.com). L’agente lo installi tu: Editora non ne include nessuno.
- **Vede quello che vedi tu.** Le letture dell’agente includono le tue modifiche non salvate.
- **Rivedi ogni modifica.** Le sue modifiche ai file aperti arrivano come modifiche annullabili al buffer che salvi tu, e ogni azione chiede prima il tuo permesso.
- **Rivedi e annulla un turno.** **Agente: Rivedi le modifiche** mostra i file scritti in un turno, prima rispetto a ora, e **Annulla il turno** li riporta com’erano. La cronologia dei file conserva un punto di ripristino per ogni turno.
- **Indicagli il codice.** **Aggiungi al prompt dell’agente** aggiunge al prompt una selezione, una modifica di un diff o un thread di revisione, e **Correggi con l’agente** gli invia un rilievo della revisione.
- **Usa gli strumenti di Editora.** Quando il [server MCP](/features/mcp/) è attivo, l’agente può anche leggere tramite esso diagnostica e commenti di revisione e proporre modifiche.
- **Resta nel progetto.** Le sue letture e scritture di file restano dentro la cartella del progetto della sua finestra, e prima del suo primo prompt in una cartella ti chiede di renderla attendibile.
- **Una finestra tutta sua.** Per eseguire più agenti fianco a fianco, apri l’[ADE](/features/ade/).

## Il tuo modello, le tue chiavi

- **API di Anthropic**, con la chiave da `ANTHROPIC_API_KEY` o dalle Impostazioni.
- **Un modello locale** tramite qualsiasi server compatibile con OpenAI, oppure tramite LM Studio o Bionic, che possono anche eseguire l’agente tramite OpenCode.
- **Codex**, tramite il tuo accesso Codex esistente. Esegue le azioni rapide ma non il completamento inline.
- **Le chiavi restano al loro posto.** Ogni provider ha la sua chiave, il suo endpoint e il suo modello, quindi cambiare provider non invia mai una chiave al server di un altro provider. Le chiavi digitate nelle Impostazioni finiscono nel portachiavi di sistema, mai in `settings.json`.

**Disattivata per impostazione predefinita.** Attivala in **Impostazioni → IA**. Consulta la [guida all’IA](/docs/ai/#turning-it-on).
