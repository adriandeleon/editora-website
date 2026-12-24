---
title: "Extensions"
summary: "Étendez l’éditeur avec des commandes, des fenêtres d’outils et des intégrations. Installez-les depuis le registre signé intégré, ou écrivez les vôtres (en Java ou avec un simple manifeste)."
description: "Ajoutez commandes, raccourcis et fenêtres d’outils avec des extensions écrites en Java ou déclarées dans un manifeste, installées depuis un registre signé après votre accord."
alt: "Le sélecteur Parcourir les extensions qui liste les extensions du registre avec leurs versions et leurs descriptions"
source: "98988844078a"
---

Les extensions étendent Editora sans le forker. Une extension ajoute des commandes, des raccourcis, des fenêtres d’outils, des éléments du menu de l’éditeur et des segments de la barre d’état.

- **Écrivez-en une en Java** avec une petite API, ou **déclarez-en une** dans un manifeste `plugin.json` avec des dossiers d’extraits et de modèles.
- **Installez depuis le registre** avec **Extensions : Parcourir les extensions**. L’index du registre est signé, et chaque téléchargement est vérifié par rapport à son empreinte SHA-256. Parcourez-le sur le web dans le [catalogue des extensions](/plugins/).
- **Installez depuis un fichier** avec **Extensions : Installer depuis un fichier…** pour un `.zip` local.

## Vous gardez le contrôle

Les extensions ne sont pas isolées dans un bac à sable : n’installez donc que celles en qui vous avez confiance. Editora vous aide à décider :

- **Il demande d’abord.** La boîte de dialogue de consentement liste le code d’une extension, les commandes externes qu’elle lance et les raccourcis qu’elle remplace. Rien n’est installé tant que vous n’avez pas accepté.
- **Il redemande** quand une mise à jour modifie le code, les commandes ou les raccourcis que vous avez acceptés.
- **Les commandes intégrées restent sûres.** Les commandes d’une extension vivent dans leur propre espace de noms : elle ne peut donc pas remplacer une commande intégrée.
- **Les problèmes s’écartent facilement.** Démarrez avec `--disable-plugins` pour une session sans aucune extension, et [Doctor](/features/doctor/) liste une extension qui n’a pas pu se charger ou démarrer, ou qui a démarré lentement.

**Désactivé par défaut.** Activez-le dans **Paramètres → Extensions**. Voir le [guide des extensions](/docs/plugins/#installing).
