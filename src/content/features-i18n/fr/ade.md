---
title: "ADE : sessions d’agent"
summary: "Un second type de fenêtre, construit autour des sessions d’agent : plusieurs à la fois dans vos projets, chacune dans son propre worktree Git, avec son plan, son diff, son terminal et ses tests à côté de la transcription."
description: "Une fenêtre pour les sessions d’agents : plusieurs à la fois, chacune dans son worktree Git, avec plan, diff, terminal et tests à côté de la transcription."
alt: "La fenêtre ADE : une liste de sessions d’agent, la transcription de la session ouverte et son plan dans un panneau latéral"
source: "f657be100fde"
---

L’**ADE** (environnement de développement agentique) est un second type de fenêtre d’Editora, pour les moments où l’agent fait le travail et où vous regardez, répondez et relisez. Il exécute les mêmes agents que le [panneau Agent IA](/features/ai/), sur les mêmes sessions, et vous pouvez donc passer de l’un à l’autre.

## Plusieurs sessions à la fois

- **Une seule liste pour tous les projets.** La barre latérale montre quelles sessions travaillent, vous attendent ou sont terminées.
- **Un worktree chacune.** Dans un dépôt Git, une nouvelle session travaille par défaut sur sa propre branche, loin de vos fichiers et des autres sessions.
- **Partez d’un ticket.** Choisissez un ticket GitHub ou GitLab, et son texte accompagne le premier prompt.

## Tout à côté de la transcription

- **Les panneaux latéraux** montrent le plan, le diff, un terminal, les fichiers, les exécutions et les tests, les problèmes, la pull request, un aperçu du navigateur, Git et le débogueur.
- **Vérifié ou non.** Un tour qui a modifié du code indique si l’agent a lancé une vérification après sa dernière modification.

## Vous gardez la main

- **Il demande d’abord.** Avec Claude Code et l’agent Editora, publier un paquet, déployer ou pousser une autre branche que celle de la session attend votre réponse dans tous les modes.
- **Revenez en arrière.** **Rembobiner jusqu’ici…** remet les fichiers dans l’état où ils étaient avant un prompt. Dans un dépôt Git, cela comprend les fichiers modifiés par une commande shell.
- **Relisez avant de fusionner.** Avec **Revue IA**, un second agent, en lecture seule, commente les modifications. **Auto-fix**, une fois activé, répond aux vérifications en échec, aux conflits et aux commentaires de revue de la pull request.

**En alpha, et inactif tant que vous n’activez pas l’IA.** Ouvrez-le avec **Fenêtre : Ouvrir l’ADE** ou `editora --ade`. Voir le [guide de l’ADE](/docs/ade/#before-you-start).
