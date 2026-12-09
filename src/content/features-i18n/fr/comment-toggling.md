---
title: "Basculer les commentaires"
summary: "Une seule touche commente ou décommente la ligne ou la sélection dans la syntaxe propre au langage : <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> et les autres."
description: "Une seule touche commente ou décommente la ligne ou la sélection dans la syntaxe du langage, conserve l’indentation et ne touche jamais à une ligne shebang."
alt: "Une méthode Java commentée en un seul bloc de commentaire, ses lignes en surbrillance"
source: "ff4ceaa7b5da"
---

Commentez une ligne ou un bloc d’une seule touche, quel que soit le langage, et appuyez de nouveau pour retrouver le code.

- **Une seule touche** pour tous les langages : **Édition : Basculer le commentaire** correspond à `M-;` dans le jeu de raccourcis Emacs et à `Ctrl+/` dans les autres (`Cmd+/` sur macOS).
- **La bonne syntaxe** : `//` et `/* */` en Java et dans les langages de type C, `#` en Python, shell et YAML, `<!-- -->` en HTML, XML et Markdown, `--` en SQL, et ainsi de suite.
- **Lignes ou blocs.** Une seule ligne reçoit un commentaire de ligne et une sélection de plusieurs lignes un commentaire de bloc, ou la forme dont dispose le langage.
- **Des marqueurs bien rangés.** L’indentation est conservée, et les marqueurs de plusieurs lignes s’alignent sur une même colonne.
- **Les scripts restent exécutables.** Une ligne shebang `#!` n’est jamais commentée, et un here-document du shell est laissé tel quel, sauf si vous sélectionnez la ligne qui l’ouvre.
- **Suit le fichier.** Dans un fichier INI comme `setup.cfg`, le caractère de commentaire est celui qu’utilise le fichier.

Voir le [guide des commentaires](/docs/editing/#comments).
