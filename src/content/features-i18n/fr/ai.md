---
title: "Assistance IA"
summary: "Actions IA ponctuelles (expliquer, réécrire, message de commit, complétion en ligne) et un agent de code intégré via ACP. Anthropic, Codex ou un modèle local. Désactivé par défaut."
description: "Actions IA facultatives (expliquer, réécrire, messages de commit, complétion en ligne) et un agent de code ACP, avec Anthropic, Codex ou un modèle local. Désactivé par défaut."
alt: "Paramètres → Agent IA avec l’agent activé, Claude Code comme client actif et le contexte de l’éditeur inclus dans les prompts"
source: "0830f1befd47"
---

Dans Editora, l’IA ne se manifeste que lorsque vous la sollicitez : des actions rapides sur le code que vous avez sous les yeux, ou un agent de code dont les modifications attendent votre relecture.

## Actions rapides

- **IA : Générer le message de commit** rédige un message à partir du diff indexé, dans la fenêtre Commit.
- **IA : Expliquer la sélection** explique le code sélectionné dans un buffer Markdown dédié.
- **IA : Réécrire la sélection…** réécrit la sélection selon votre consigne, en une seule modification annulable.
- **La complétion en ligne** affiche une suggestion discrète d’une ligne au curseur après une pause dans la frappe, et Tab l’accepte. Elle a son propre interrupteur et son propre modèle rapide.

## Un agent de code à côté de votre code

- **L’agent de votre choix.** Claude Code est l’agent par défaut, et Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code et OpenCode fonctionnent aussi, via l’[Agent Client Protocol](https://agentclientprotocol.com). C’est vous qui installez l’agent ; Editora n’en embarque aucun.
- **Il voit ce que vous voyez.** Ses lectures incluent vos modifications non enregistrées.
- **Vous relisez chaque modification.** Ses modifications des fichiers ouverts arrivent comme des modifications de buffer annulables que vous enregistrez vous-même, et chaque action demande d’abord votre permission.
- **Relire et annuler un tour.** **Agent : Revoir les modifications** montre les fichiers qu’un tour a écrits, avant et maintenant, et **Annuler le tour** les remet en l’état. L’historique des fichiers conserve un point de restauration par tour.
- **Montrez-lui le code.** **Ajouter au prompt de l’agent** ajoute une sélection, une modification d’un diff ou un fil de revue au prompt, et **Corriger avec l’agent** lui envoie un constat de revue.
- **Il dispose des outils d’Editora.** Lorsque le [serveur MCP](/features/mcp/) est actif, l’agent peut aussi lire par son biais les diagnostics et les commentaires de revue, et proposer des modifications.
- **Il reste dans le projet.** Ses lectures et écritures de fichiers restent dans le dossier de projet de sa fenêtre, et il vous demande d’approuver un dossier avant son premier prompt dans celui-ci.
- **Une fenêtre à lui.** Pour exécuter plusieurs agents côte à côte, ouvrez l’[ADE](/features/ade/).

## Votre modèle, vos clés

- **L’API Anthropic**, avec la clé de `ANTHROPIC_API_KEY` ou des Paramètres.
- **Un modèle local** via n’importe quel serveur compatible OpenAI, ou via LM Studio ou Bionic, qui peuvent aussi faire tourner l’agent via OpenCode.
- **Codex**, avec votre connexion Codex existante. Il prend en charge les actions rapides, mais pas la complétion en ligne.
- **Les clés restent à leur place.** Chaque fournisseur garde sa propre clé, son propre point de terminaison et son propre modèle : changer de fournisseur n’envoie donc jamais une clé au serveur d’un autre fournisseur. Les clés saisies dans les Paramètres vont dans le trousseau du système, jamais dans `settings.json`.

**Désactivé par défaut.** Activez l’IA dans **Paramètres → IA**. Consultez le [guide de l’IA](/docs/ai/#turning-it-on).
