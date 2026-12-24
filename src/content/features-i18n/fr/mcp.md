---
title: "Serveur MCP"
summary: "Permet à un agent IA comme Claude Code de lire ce qui est ouvert dans Editora, de proposer des modifications que vous acceptez ou rejetez, et de participer à la revue de code. En boucle locale uniquement, il demande avant d’agir, désactivé par défaut."
description: "Un serveur MCP local dans Editora : des agents comme Claude Code lisent l’état de l’éditeur, proposent des modifications, lancent les commandes approuvées et commentent les revues."
alt: "Paramètres → Serveur MCP avec le serveur MCP en boucle locale activé"
source: "029d5cc9d37d"
---

Le serveur MCP permet à un agent IA comme Claude Code de travailler avec l’éditeur que vous avez ouvert. L’agent voit vos fichiers, vos problèmes et l’état Git, et agit par les propres commandes d’Editora, où vous pouvez voir et annuler ce qu’il fait.

## Configurer une fois

- **Une commande pour Claude Code** : `claude mcp add --scope user editora -- editora mcp`. Elle trouve seule l’éditeur en cours d’exécution et continue de fonctionner après un redémarrage d’Editora. **Copier la commande de connexion** dans **Paramètres → Serveur MCP** copie la ligne.
- **Claude Desktop** installe les outils d’Editora depuis une extension, et un plugin Claude Code ajoute des skills de revue et des commandes slash.

## Ce qu’un agent peut faire

- **Lire l’état en direct** : fichiers ouverts avec leur texte non enregistré, sélection, diagnostics, symboles, définitions, références et survol, état Git, Historique local, résultats de tests et débogueur en pause.
- **Surveiller des ressources** : il est prévenu quand un fichier s’ouvre ou se ferme et quand un fichier surveillé change.
- **Proposer des modifications** : une modification s’ouvre en diff avec la raison donnée par l’agent, et vous l’acceptez, la modifiez ou la rejetez.
- **Lancer les commandes que vous approuvez** : chaque commande qu’il lance vous est d’abord soumise, avec **Toujours autoriser** pour celle à laquelle vous faites confiance.
- **Participer à la revue de code** : lister les fils de revue, laisser des remarques sur des lignes, répondre et résoudre ce qu’il a corrigé.
- **Refactoriser et déboguer** : renommer un symbole, appliquer un correctif rapide ou formater avec le serveur de langage, et exécuter un test en échec dans le débogueur.

## Vous gardez la main

- **Demander est la règle.** Les modifications sont proposées et les commandes soumises d’abord, y compris sur les installations antérieures à cet ajout. Un agent ne peut désactiver ni l’un ni l’autre.
- **Annulez ce qu’il a fait.** **Agent : Revoir les modifications** montre ce qu’une série de modifications de l’agent a changé, et **Annuler le tour** le rétablit.
- **Sur cet ordinateur uniquement.** Le serveur écoute en boucle locale, exige un jeton et refuse les requêtes venant de pages web.
- **Hors des endroits privés.** Les modifications refusent le dossier de configuration d’Editora, le dossier `.editora/` d’un projet et les dossiers de gestion de versions comme `.git/`, et aucun outil ne lit un fichier chiffré.

**Désactivé par défaut.** Activez-le dans **Paramètres → Serveur MCP** ou avec **Affichage : Activer/désactiver le serveur MCP**, et acceptez l’avertissement de sécurité. Voir le [guide du serveur MCP](/docs/mcp/#enabling-and-connecting).
