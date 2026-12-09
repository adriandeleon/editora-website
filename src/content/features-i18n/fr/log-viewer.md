---
title: "Visionneuse de journaux serveur"
summary: "Ouvrez un fichier journal, un journal <code>.gz</code> ou un flux en direct depuis Docker, Kubernetes, journald ou SSH : niveaux colorés, Suivre, filtres par niveau, motif et heure, résumé, et journaux fusionnés par ordre chronologique."
description: "Un mode journal avec niveaux colorés, Suivre, filtres par niveau, motif et heure, résumés, journaux fusionnés et flux en direct depuis Docker, Kubernetes ou SSH."
alt: "Un fichier .log en mode Affichage avec les niveaux colorés, une zone de filtre et la trace de pile d’une erreur mise en évidence"
source: "7fa64aafbb58"
---

---
---
Editora lit les journaux serveur comme des entrées, pas comme des lignes : chaque niveau a sa couleur, les nouvelles lignes arrivent au fil de leur écriture, et des filtres réduisent un long journal à la partie qui compte. Les fichiers `.log` s’ouvrent ainsi, tout comme les journaux après rotation, `catalina.out`, `syslog` et les fichiers dont le contenu ressemble à un journal.

## Le lire

- **Des couleurs par gravité** marquent FATAL, ERROR, WARN, INFO, DEBUG et TRACE dans le texte et dans une barre le long du bord gauche, pour les formats courants Java, syslog, serveur web, .NET et JSON.
- **Avertissements et erreurs sur la barre de défilement**, en orange et en rouge ; survolez-en un pour le lire, cliquez pour y aller.
- **Les journaux compressés** comme `app.log.2.gz` s’ouvrent directement.

## Le suivre en direct

- **Suivre** affiche les nouvelles lignes à mesure que le fichier grandit, comme `tail -f`, et continue après une rotation du journal. Activez-le avec `C-c C-l t` dans le jeu de raccourcis Emacs, `Ctrl+Alt+Shift+L` dans les autres (`Cmd+Option+Shift+L` sur macOS).
- **Les très gros journaux** s’ouvrent à la fin, pour que les lignes les plus récentes soient là tout de suite.
- **Journal : Ouvrir un flux de journal…** suit `docker logs -f`, `kubectl logs -f`, `journalctl -f`, un fichier via SSH ou n’importe quelle commande, avec les mêmes filtres.

## L’affiner

- **Les filtres par niveau et par motif** ne gardent que ce que vous voulez, au fil de la saisie. `C-c C-l f` dans le jeu de raccourcis Emacs y place le focus, `Ctrl+Alt+Shift+F` dans les autres (`Cmd+Option+Shift+F` sur macOS).
- **Masquer** écarte les entrées que vous ne voulez jamais voir, comme les health checks.
- **Des entrées entières** : une ligne trouvée amène sa trace de pile, les lignes gardent leur vrai numéro et la barre compte ce qui est affiché.
- **Les heures** : **Journal : Aller à l’heure…** saute à un instant, et **Journal : Filtrer par heure…** garde les entrées entre deux heures.
- **Des filtres mémorisés** : un journal s’ouvre avec les filtres que vous y avez laissés.

## Le comprendre

- **Journal : Résumer** indique les niveaux, les entrées au fil du temps, les messages les plus fréquents et les plus longs silences.
- **Journal : Fusionner des journaux…** ouvre plusieurs journaux comme un seul, dans l’ordre où leurs entrées ont été écrites.

Les journaux s’ouvrent en mode Affichage, en lecture seule avec un bandeau **Activer l'édition**, et Suivre continue d’afficher les nouvelles lignes.

**Activé par défaut.** Désactivez-le dans **Paramètres → Éditeur → Journaux**. Voir le [guide de la visionneuse de journaux serveur](/docs/log-viewer/).
