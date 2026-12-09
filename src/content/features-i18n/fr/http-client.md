---
title: "Client HTTP"
summary: "Exécutez des requêtes <code>.http</code> / <code>.rest</code> depuis un ▶ dans la marge ou une touche, avec environnements, variables, enchaînement de requêtes et une vue de la réponse qui montre exactement ce qui a été envoyé. Repose sur le client HTTP du JDK."
description: "Exécutez des requêtes .http et .rest depuis l’éditeur ou avec editora http en ligne de commande, avec environnements, variables, enchaînement et tests."
alt: "Un fichier .http avec deux requêtes et un script de test, à côté de la réponse JSON d’un 200 OK"
source: "a5d70c7cdf38"
---

---
---
Essayez une API sans quitter l’éditeur. Écrivez des requêtes dans un fichier `.http` ou `.rest`, envoyez-en une avec le ▶ vert à côté, et lisez la réponse à côté de la requête qui l’a produite. Rien d’autre à installer.

**HTTP : Exécuter la requête au curseur** correspond à `C-c C-c` dans le jeu de raccourcis Emacs et à `Ctrl+Alt+R` dans les autres (consultez les [raccourcis clavier](/keybindings/) pour macOS). **HTTP : Exécuter toutes les requêtes du fichier** correspond à `C-c C-r` dans le jeu de raccourcis Emacs.

## Écrire des requêtes

- **Le format de requêtes HTTP de JetBrains**, avec des requêtes séparées par `###`, et une partie de la syntaxe de VS Code REST Client.
- **Variables et environnements** : `{{name}}` vient du fichier, d’un environnement `http-client.env.json` choisi dans la pastille Env., d’un fichier `.env` ou d’une valeur dynamique comme `{{$uuid}}`.
- **Enchaînement** : une requête lit une valeur dans une réponse précédente, si bien qu’une connexion transmet le jeton à l’appel suivant.
- **Corps et authentification** : corps multipart et fichiers, et raccourcis pour Basic et Digest.
- **De l’aide pendant la frappe** : `{{` propose les variables disponibles, et une variable inconnue est soulignée, avec une correction qui bascule vers un environnement qui la définit.

## Tester la réponse

- **Les lignes `# @assert`** vérifient le statut, un en-tête ou une valeur JSON sans écrire de code.
- **Les gestionnaires de réponse JavaScript** exécutent des scripts `client.test(…)` à la JetBrains avec votre propre Node.js.
- **Les scripts de pré-requête** signent une requête ou définissent ses variables avant son envoi.
- **Dossiers de confiance** : les scripts ne s’exécutent, et les requêtes ne lisent votre environnement, que dans les dossiers auxquels vous faites confiance, ou après votre accord.

## Lire la réponse

- **À côté de la requête** : la réponse s’ouvre comme aperçu du fichier `.http`, avec le statut, la durée et la taille dans son en-tête.
- **Des onglets** contiennent le corps, mis en forme et coloré, les en-têtes, les résultats des tests, la requête exactement telle qu’envoyée, et les avertissements.
- **Des résultats sur chaque ligne de requête**, comme `200 OK · 83 ms · ✗ 1 of 3 tests`, et un message clair quand il n’y a pas eu de réponse.
- **Historique** : les 10 dernières réponses de chaque fichier sont conservées, avec les en-têtes d’identification masqués.
- **cURL** : **HTTP : Copier la requête en cURL** donne une commande que l’on peut coller sans risque, et **HTTP : Importer cURL depuis le presse-papiers** reprend une copie faite depuis un navigateur.

## Exécuter en ligne de commande

`editora http` (`editora-cli http` sous Windows) exécute toutes les requêtes d’un fichier dans l’ordre, avec les mêmes enchaînements, vérifications et gestionnaires, pour la CI et les scripts. La commande accepte un environnement et des variables, écrit un rapport JUnit XML avec `--report`, et se termine avec le code 1 quand une requête ou un test échoue. `editora http --help` liste toutes les options.

**Activé par défaut.** Désactivez-le dans **Paramètres → Web**. Consultez le [guide du client HTTP](/docs/http-client/#writing-requests).
