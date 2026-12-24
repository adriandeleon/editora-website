---
title: "Aperçus de fichiers intelligents"
summary: "Ouvrez un fichier de données ou de configuration et lisez-le d’un coup d’œil : JSON, YAML, TOML et XML en arbres, poms Maven en résumés, OpenAPI en documentation d’API, Markwhen en frises chronologiques, et crontab, systemd ou Dockerfile en langage clair."
description: "Des aperçus lisibles : arbres JSON, YAML, TOML et XML, poms Maven, documentation OpenAPI, frises Markwhen, et crontab, systemd ou Dockerfile en langage clair."
alt: "Un fichier de configuration YAML en vue Scindé : la source à gauche et son arbre de données à droite, avec les clés name, version, features et authors et leurs valeurs typées"
source: "1fcf5bd519ea"
---

Les fichiers de données et de configuration bruts sont difficiles à lire. Editora donne à chacun un aperçu qui montre ce que le fichier signifie, dans les mêmes vues Éditeur, Scindé et Aperçu que le Markdown.

## Données et spécifications

- **Des arbres de données** pour JSON, YAML et TOML, repliables et colorés par type, et un arbre d’éléments pour XML.
- **Les poms Maven en résumé** : coordonnées, dépendances, plugins, propriétés et profils en colonnes alignées, au lieu de l’arbre XML générique. **Maven : Basculer résumé POM / vue XML** revient en arrière.
- **Une documentation d’API** pour un fichier OpenAPI 3 ou Swagger 2 : endpoints, badges de méthode, paramètres, réponses et schémas, avec un bouton pour revenir à l’arbre.
- **Des frises chronologiques Markwhen** pour les fichiers `.mw` et `.markwhen`, avec une vue calendrier mensuelle et un export JSON.

## Les fichiers de configuration en langage clair

- **crontab** : `30 2 * * 1-5` se lit « À 02:30, du lundi au vendredi », avec les prochaines exécutions.
- **Les unités systemd**, avec les prochains déclenchements d’un timer `OnCalendar=`.
- **La configuration SSH**, un résumé de connexion par hôte, et les montages **fstab**.
- **Dockerfile**, un condensé par étape de build, et les workflows **GitHub Actions**, avec leurs déclencheurs et leurs jobs.
- **Les lignes mal formées sont signalées**, si bien que l’aperçu détecte aussi les erreurs.

## Visionneuses

- **Les fichiers PDF** s’ouvrent dans une visionneuse de pages en lecture seule.
- **Les fichiers SVG** restent modifiables et gagnent un aperçu rendu en direct.
- **Les fichiers binaires** s’ouvrent en vidage hexadécimal.

**Activés par défaut.** Désactivez un à un les aperçus de données, de pom, SVG et de configuration dans **Paramètres → Éditeur → Aperçus de fichiers**. Voir le [guide des aperçus](/docs/previews/).
