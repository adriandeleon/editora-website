---
title: "Vérification orthographique"
summary: "Des soulignements ondulés rouges dans la prose, les commentaires et les chaînes, jamais dans vos identifiants, avec des suggestions à portée de clic droit. Anglais, espagnol et français."
description: "Vérification orthographique de la prose, des commentaires et des chaînes en anglais, espagnol et français, avec suggestions, dictionnaire personnel et dictionnaire technique."
alt: "Un paragraphe Markdown avec quatre mots mal orthographiés soulignés en rouge"
source: "569b37f9d45f"
---

Les fautes de frappe reçoivent un soulignement ondulé rouge partout où des gens liront le texte, et les identifiants de votre code sont laissés tranquilles : les soulignements qui restent valent la peine d’être corrigés.

## Ce qui est vérifié

- **La prose** en texte brut, Markdown, HTML et Typst est vérifiée en entier, hormis le code, les cibles de liens et le balisage.
- **Le code source** n’a que ses commentaires et ses chaînes littérales vérifiés.
- **Les formats de données et de configuration** comme JSON, YAML et TOML sont désactivés par défaut. Cochez ou décochez n’importe quel type de fichier dans **Paramètres → Orthographe → Types de fichiers**.

## Corriger un mot

- **Faites un clic droit** sur un mot signalé pour obtenir des suggestions, **Ajouter au dictionnaire** ou **Ignorer**.
- **Travaillez au clavier** avec **Orthographe : Faute suivante** et **Orthographe : Corriger le mot sous le curseur…** (`M-S-4` dans le jeu de raccourcis Emacs). Les commandes d’ajout et d’ignorance sont aussi dans la palette.

## Dictionnaires

- **L’anglais** (US et UK), **l’espagnol** et **le français** sont fournis avec l’application, sans bibliothèque native à installer. Choisissez-en un par fichier avec **Orthographe : Définir la langue…**, ou définissez celui par défaut dans **Paramètres → Orthographe**.
- **Vos mots** sont rangés dans `dictionary.txt`, conservé d’une session à l’autre.
- **Un dictionnaire technique** de plus de 2 000 termes, comme `async`, `kubernetes` et `worktree`, évite que les mots de la programmation soient signalés, pluriels et possessifs compris.

**Activée par défaut.** Désactivez-la dans **Paramètres → Orthographe**. Voir le [guide de la vérification orthographique](/docs/languages/#spell-checking).
