---
title: "Coloration syntaxique"
summary: "Des grammaires TextMate pour des dizaines de langages, de Java, Python, Rust et Go à Astro, SQL et Markdown, avec des couleurs par paire de parenthèses et la détection du langage d’après un shebang."
description: "Une coloration précise pour des dizaines de langages qui ne ralentit jamais la saisie, avec le langage détecté d’après un shebang ou une modeline, et des couleurs par paire de parenthèses."
alt: "Une classe Java dans le thème Editora Light, avec mots-clés, types, chaînes et commentaires chacun dans sa couleur"
source: "b256002271b7"
---

Des couleurs justes rendent le code plus rapide à lire et les erreurs plus faciles à repérer. Editora colore des dizaines de langages avec des grammaires TextMate, le format qu’utilisent VS Code et Sublime Text, et tient la coloration à jour à chaque frappe sans ralentir votre saisie.

## Le bon langage pour chaque fichier

- **Des dizaines de langages** : Java, Python, Rust, Go, C et C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown et bien d’autres, plus des formats de configuration comme YAML, TOML, INI et Dockerfile.
- **Les fichiers mixtes** colorent chaque partie dans son propre langage : le frontmatter, le HTML et le CSS d’Astro utilisent la grammaire Astro officielle.
- **Un fichier au nom peu parlant** prend son langage d’un shebang comme `#!/usr/bin/env bash` ou d’une modeline vim ou Emacs.
- **Le sélecteur de langage de la barre d’état** le définit à la main, et le serveur de langage, Exécuter et l’icône de l’onglet suivent.
- **Les noms de fichiers familiers** s’ouvrent dans le bon langage sans extension, comme `.bashrc`, `.envrc`, `requirements.txt` et les fichiers `BUILD` de Bazel.

## Juste et rapide

- **Avec état** : l’état de la grammaire passe d’une ligne à l’autre, si bien que les commentaires de bloc, les heredocs et les chaînes sur plusieurs lignes sont colorés correctement.
- **Incrémentale** : une modification ne retokenise qu’à partir de la ligne changée, en arrière-plan, si bien qu’un gros fichier reste réactif.
- **Assortie au thème** : les couleurs des tokens suivent le thème d’éditeur que vous choisissez.

## Couleurs par paire de parenthèses

Chaque `()`, `[]` et `{}` est teinté selon sa profondeur d’imbrication : « à quelle profondeur suis-je ? » se lit sans compter. La mise en évidence de la parenthèse correspondante répond à « où se ferme *celle-ci* ? », et les deux se combinent sur le même caractère. Les parenthèses à l’intérieur des chaînes et des commentaires sont ignorées : un `{` égaré dans une chaîne ne décale pas la couleur de toutes les parenthèses qui suivent.

**Activée par défaut.** Désactivez les couleurs par paire de parenthèses dans **Paramètres → Éditeur**. Voir le [guide des langages](/docs/languages/#syntax-highlighting).
