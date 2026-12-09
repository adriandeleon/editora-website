---
title: "L’héritage d’Emacs"
summary: "Le <em>modèle</em> d’édition d’Emacs, pas seulement ses raccourcis : un kill ring et un mark ring, des registres, les rectangles <code>C-x r</code>, le narrowing, query-replace, les arguments préfixes <kbd>C-u</kbd> et les déplacements structurels par sexp. Emacs est le jeu de raccourcis par défaut."
description: "Le modèle d’édition d’Emacs dans Editora : kill ring, mark ring, registres, rectangles C-x r, narrowing, query-replace, arguments préfixes C-u et déplacements par sexp."
alt: "La palette de commandes filtrée par « kill », qui liste les commandes kill d’Emacs avec leurs raccourcis"
source: "36c90b904d2c"
---

Bien des éditeurs proposent un « keymap Emacs » qui associe une poignée de raccourcis à leurs propres commandes. Editora construit le modèle sous-jacent : les concepts qu’un utilisateur d’Emacs utilise sans y penser sont de vraies fonctionnalités, pas des alias de raccourcis. Tous les raccourcis ci-dessous appartiennent au jeu de raccourcis Emacs, celui par défaut ; les mêmes commandes sont dans la palette et peuvent être liées dans les quatre autres jeux de raccourcis.

## Kill et yank

Le kill ring conserve les 120 derniers kills, les kills consécutifs se fusionnent en une seule entrée, et le ring est partagé avec le presse-papiers du système dans les deux sens.

- **Kill** : `C-k` ligne, `M-d` mot, `M-backspace` mot précédent, `C-S-backspace` ligne entière, `M-z` jusqu’au caractère (zap to char), `C-M-k` sexp.
- **Yank** : `C-y` colle, et `M-y` remonte dans le ring.

## Mark, rectangles et registres

- **La mark** : `C-space` la pose, `C-x C-space` remonte dans le ring, `C-x h` marque tout le buffer. Le ring est propre à chaque buffer, et les marks restent attachées à leur texte pendant que vous modifiez.
- **Rectangles** : toute la famille `C-x r` agit sur les colonnes entre le point et la mark : kill, copy, yank, delete, clear, open, string-rectangle et number-lines, chacun en une seule étape d’annulation.
- **Registres de texte** : `C-x r s` copie la région dans un registre d’un caractère, et `C-x r i` l’insère.
- **Registres de position** : `C-x r space` enregistre le point, et `C-x r j` y revient, en ouvrant le fichier s’il est fermé. La position suit les modifications de son fichier.
- **Édition : Lister les registres** les affiche tous. Les registres durent le temps de la session, un jeu par fenêtre.

## Restreindre, chercher et se déplacer

- **Narrowing** : `C-x n n`, `C-x n d` et `C-x n f` restreignent à la région, au defun ou à une région repliable, et `C-x n w` élargit. La recherche, le remplacement et les macros ne voient que la partie restreinte ; l’enregistrement écrit tout le fichier. Voir [Restriction à la structure](/features/structure-narrowing/).
- **Recherche incrémentale** : `C-s` et `C-r`, en répétant le raccourci pour passer d’une correspondance à l’autre.
- **Query-replace** : `M-S-5` (le `M-%` d’Emacs) et `C-M-S-5` pour la forme regexp, avec les réponses habituelles `y`, `n`, `!`, `.` et `q`.
- **Occur** : `M-s o` liste toutes les lignes correspondantes du buffer.
- **Sexps et defuns** : `C-M-f` et `C-M-b` se déplacent par sexp, `C-M-space` en marque une, `C-M-a` et `C-M-e` sautent au début et à la fin d’un defun.
- **Saut par étiquette** : `M-g j` et `M-g S-l` sautent vers n’importe quel caractère ou ligne visible en tapant son étiquette, dans l’esprit d’avy.

## Répéter et enregistrer

- **Arguments préfixes** : `C-u` répète la commande suivante, comme dans `C-u 5 C-n`, ou `C-u 40 -` pour une rangée de tirets.
- **Macros clavier** : `F3` enregistre, `F4` arrête, `C-x e` rejoue, et une macro enregistrée devient une commande que vous pouvez lier à une touche. Voir [Macros clavier](/features/macros/).
- **M-x** trouve n’importe quelle commande par son nom, avec sa description et son raccourci, et une ligne grisée explique pourquoi une commande ne peut pas s’exécuter. Voir le [cœur piloté par les commandes](/features/command-driven-core/).

## Le reste de la mémoire musculaire

- **Transposer** : `C-t`, `M-t` et `C-x C-t`.
- **Remplir** : `M-q` remplit un paragraphe jusqu’à la colonne de remplissage, avec un auto-fill facultatif.
- **Casse** : `M-u`, `M-l` et `M-c`.
- **Espaces et lignes** : `M-\`, `M-space`, `C-x C-o`, `C-o` et `M-S-6` (le `M-^` d’Emacs).
- **Commentaires et abréviations** : `M-;` commente, `C-x a g` définit une abréviation et `C-x a e` la développe.
- **Faire marche arrière** : `C-g` annule tout.

## Ce qu’Editora fait autrement

- **Pas d’Elisp.** Editora répond à « peut-il faire X ? » en [exécutant les outils que vous avez installés](/features/doctor/) : votre `git`, votre `ripgrep`, vos serveurs de langage. Vous l’étendez avec des [extensions](/features/plugins/) et le système de commandes : il ne remplace donc pas une configuration Emacs peaufinée.
- **Découvrable par défaut.** Chaque action a un titre et une description, les Paramètres sont une vraie fenêtre avec des cases à cocher, et vous ne devriez pas avoir besoin du manuel pour trouver une fonctionnalité.
- **Un choix par défaut, pas une obligation.** Quatre autres [jeux de raccourcis](/features/keymaps/) complets sont fournis, et n’importe quelle commande peut être réaffectée.
- **Des fenêtres modernes.** Des onglets, des fenêtres d’outils, une arborescence de projet, le glisser-déposer et une souris qui fonctionne remplacent le modèle de buffers et de fenêtres d’Emacs.

## Limites du portage

- `C-u` répète au lieu de transmettre un véritable argument numérique : un argument négatif n’inverse donc pas un déplacement.
- Les rectangles comptent en colonnes de caractères : une tabulation compte pour une.
- Les registres de nombres, de rectangles et de configurations de fenêtres, un mark ring global entre buffers et dabbrev ne sont pas pris en charge ; `M-/` ouvre la complétion à la place.

Parcourez la [liste des commandes](/commands/) ou les [raccourcis clavier](/keybindings/). Consultez le [guide du modèle d’édition d’Emacs](/docs/editing/#the-emacs-editing-model).
