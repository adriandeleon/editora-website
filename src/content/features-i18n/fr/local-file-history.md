---
title: "Historique local"
summary: "Des instantanés de vos fichiers au fil du temps, pris à l’enregistrement, à l’enregistrement automatique et avant un rechargement externe, pour comparer ou restaurer une version antérieure sans avoir besoin de Git."
description: "Des instantanés de vos fichiers à l’enregistrement et avant les rechargements externes, pour comparer ou restaurer une version, avec libellés et fichiers supprimés. Sans Git."
alt: "La fenêtre Historique local : les versions enregistrées d’un fichier Java, l’une d’elles comparée au texte actuel"
source: "f29229a993b6"
---

---
---
Editora conserve les versions antérieures de vos fichiers sur cette machine : une mauvaise modification, un après-midi perdu ou une suppression accidentelle peuvent être annulés, même dans un dossier qui n’est pas sous Git.

## Ce qu’il conserve

- **Chaque enregistrement et enregistrement automatique** devient une révision, et la version à partir de laquelle vous avez commencé la session est conservée aussi.
- **Avant que quoi que ce soit ne remplace votre texte** : une modification extérieure, un rétablissement, Remplacer dans les fichiers, une écriture d’un agent IA ou un abandon Git conservent chacun une copie au préalable.
- **Fichiers supprimés** : supprimer un fichier dans Editora en prend d’abord un instantané, pour qu’il puisse revenir.

## Revenir en arrière et restaurer

- **La fenêtre Historique local** s’ouvre avec `M-g l` dans le jeu de raccourcis Emacs, `Alt+Shift+H` dans les autres (`Ctrl+Cmd+H` sur macOS), et liste les révisions du fichier avec le moment et la raison de chaque enregistrement.
- **Comparez** n’importe quelle révision avec le fichier actuel côte à côte, et le diff suit vos modifications.
- **Restaurez** toute la révision, ou récupérez des modifications une par une avec les flèches du diff. Les deux sont annulables, et rien n’est écrit tant que vous n’enregistrez pas.
- **Libellés** : **Historique local : Poser un libellé…** nomme un moment, comme « avant la refactorisation », et les versions avec libellé sont conservées plus longtemps.
- **Historique local : Modifications récentes…** liste les dernières révisions du projet, tous fichiers confondus.
- **L’historique d’un dossier** : faites un clic droit sur un dossier dans l’arborescence Projet pour voir tous les fichiers qu’il contient, les fichiers supprimés barrés, et en récupérer un.

L’historique suit un fichier quand vous le renommez ou le déplacez, et les anciennes révisions sont élaguées selon les limites que vous définissez.

**Activé par défaut.** Désactivez-le dans **Paramètres → Espace de travail → Historique local**. Consultez le [guide de l’historique local](/docs/local-history/).
