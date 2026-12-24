---
title: "Rechercher partout"
summary: "Un seul sélecteur pour les <strong>commandes, fichiers et symboles</strong>. Tapez le nom de ce que vous cherchez au lieu de choisir d’abord dans quel outil de recherche il se trouve. Un préfixe <code>&gt;</code>, <code>#</code> ou <code>@</code> restreint la recherche quand vous le savez déjà."
description: "Un seul sélecteur pour les commandes, les fichiers du projet et les symboles, groupés par source. Un préfixe > (commandes), # (fichiers) ou @ (symboles) le limite à un seul type."
alt: "Rechercher partout pour « theme », avec les fichiers et symboles correspondants dans des groupes séparés"
source: "ef9ed9d1cad6"
---

Tous les autres sélecteurs vous demandent de choisir quel genre de chose vous voulez avant de pouvoir taper son nom. Rechercher partout saute cette étape : tapez le nom, et commandes, fichiers du projet et symboles sont cherchés ensemble.

- **Ouvrez-le** : `M-S-x` dans le jeu de raccourcis Emacs, `Ctrl+Shift+E` dans les autres (`Cmd+Shift+E` sur macOS).
- **Restreignez quand vous savez** : commencez par `>` pour les commandes seules, `#` pour les fichiers seuls ou `@` pour les symboles seuls.
- **Des résultats groupés** : commandes, fichiers et symboles gardent chacun leur groupe et une juste part des lignes, si bien que des milliers de symboles ne chassent jamais de la liste la commande que vous vouliez.
- **Le meilleur groupe d’abord** : les groupes sont classés selon leur meilleure correspondance, pas selon leur nombre de correspondances.
- **Pédagogique comme la palette** : une requête vide liste toutes les commandes, la commande d’une fonction désactivée est grisée avec le paramètre qui l’active, et la description de la ligne en surbrillance se trouve sous la liste.
- **Aucun serveur requis** : les symboles viennent de l’[index des symboles du projet](/features/code-navigation/) d’Editora, ils fonctionnent donc sans serveur de langage installé.
- **Un seul raccourci pour tout** : **Le raccourci de la palette ouvre Rechercher partout** dans **Paramètres → Interface → Sélecteurs** donne le raccourci de la palette à Rechercher partout.

Dans un [projet distant](/features/remote-sftp/), il liste les fichiers de l’hôte et n’a pas de symboles.

Voir le [guide de la navigation](/docs/navigation/#search-everywhere).
