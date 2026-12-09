---
title: "Récupération après plantage"
summary: "Les modifications non enregistrées, y compris celles des buffers sans titre, sont conservées pendant que vous travaillez et vous sont reproposées au lancement suivant si Editora ne s’est pas fermé normalement. La restauration n’écrit jamais dans vos fichiers."
description: "Editora conserve une copie de récupération des modifications non enregistrées, buffers sans titre compris, et vous les repropose en onglets non enregistrés après un plantage."
alt: "Paramètres → Espace de travail avec « Conserver une copie de récupération des modifications non enregistrées » activé"
source: "5febfd908b4e"
---

---
---
Editora conserve une copie de récupération de chaque buffer contenant des modifications non enregistrées, y compris les buffers sans titre, dans chaque fenêtre. Les copies se trouvent dans le dossier de configuration et sont écrites pendant que vous travaillez.

Si Editora ne s’est pas fermé normalement (plantage, arrêt forcé, déconnexion, coupure de courant), le lancement suivant vous repropose les modifications.

- La restauration ouvre le texte dans des **onglets non enregistrés**. Elle n’écrit jamais dans vos fichiers : c’est vous qui décidez quoi enregistrer.
- Un fichier modifié sur le disque entre-temps est signalé.
- Une copie est supprimée lorsque vous enregistrez, rétablissez ou fermez le buffer.
- Si une refactorisation qui déplace ou supprime des fichiers est interrompue, Editora propose de remettre les fichiers en place à la prochaine ouverture du projet.

Les buffers de plus de 16,8 millions de caractères environ ne sont pas couverts. **Fichier : Récupérer les modifications non enregistrées…** montre ce qui est conservé.

**Activé par défaut.** Désactivez la récupération dans **Paramètres → Espace de travail** (**Conserver une copie de récupération des modifications non enregistrées**) ou avec **Affichage : Basculer la récupération après plantage**. Consultez le [guide de la récupération après plantage](/docs/undo-history/#crash-recovery).
