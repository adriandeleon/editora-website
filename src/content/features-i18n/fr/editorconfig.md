---
title: "EditorConfig"
summary: "Respecte le <code>.editorconfig</code> d’un projet : style et taille d’indentation, largeur de tabulation, fins de ligne, jeu de caractères, longueur de ligne maximale, et à l’enregistrement suppression des espaces de fin / saut de ligne final. Activé par défaut."
description: "Editora suit le .editorconfig d’un projet : style et taille d’indentation, largeur de tabulation, fins de ligne, encodage, longueur maximale, espaces de fin et saut de ligne final."
alt: "Un fichier .editorconfig avec des sections pour tous les fichiers, Java, XML, JSON et YAML"
source: "aa02d7709c80"
---

Editora lit le `.editorconfig` d’un projet pour que vos fichiers suivent automatiquement les conventions du projet. À l’ouverture d’un fichier, il trouve la configuration la plus proche en remontant l’arborescence jusqu’à un fichier `root = true`, le répertoire le plus proche l’emportant.

Il respecte les clés courantes :

- **`indent_style`** / **`indent_size`** / **`tab_width`** : Tab et Entrée les suivent, tout comme les nouveaux fichiers créés à partir de modèles.
- **`end_of_line`** et **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), conservés à la lecture et à l’enregistrement. Un encodage que vous choisissez vous-même pour un fichier ([Rouvrir ou enregistrer avec un encodage](/features/file-encodings/)) a la priorité.
- **`max_line_length`**, qui définit la première [règle](/features/rulers-indent-guides/) (`off` les masque toutes).
- À l’enregistrement, **`trim_trailing_whitespace`** et **`insert_final_newline`**.

Les scripts shell gardent des fins de ligne LF et aucune marque d’ordre des octets : `end_of_line = crlf` et `charset = utf-8-bom` ne leur sont pas appliqués, car bash ne peut pas exécuter un tel script.

Sans `.editorconfig`, une préférence globale **Style d'indentation** (Détecter depuis le fichier / Espaces / Tabulations) s’applique quand même. **Affichage : Activer/désactiver la prise en charge d'EditorConfig** active ou désactive EditorConfig depuis la palette.

**Activé par défaut.** Désactivez-le dans **Paramètres → Éditeur**. Consultez le [guide EditorConfig](/docs/editorconfig/#supported-keys).
