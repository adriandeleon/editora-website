---
title: "Autocomplétion"
summary: "Complétion pendant la frappe : une fenêtre contextuelle pour le code (LSP + extraits) et du texte fantôme en ligne pour la prose. Déclenchement avec <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Une fenêtre de complétion qui fusionne les résultats du serveur de langage et les extraits pour le code, et des suggestions en texte fantôme pour la prose."
alt: "Une illustration de remplacement d’un éditeur, avec de pâles lignes de code et le mot Autocomplete"
source: "7988251ce0fe"
---

La complétion épargne des frappes et le détour par la documentation : Editora suggère la suite pendant que vous tapez, à partir de votre serveur de langage et de vos extraits dans le code, et d’une liste de mots dans la prose.

- **Une seule fenêtre dans le code** fusionne les résultats du serveur de langage et les extraits ; Entrée ou Tab valide.
- **La liste complète** : tout ce que le serveur propose est listé, si bien que `os.` en Python affiche tous les membres du module.
- **La documentation à côté de la liste** affiche la signature et la documentation de l’élément en surbrillance, et s’élargit pour une longue signature.
- **Les extraits** lancent une session de points de tabulation : Tab passe d’un champ à remplir au suivant.
- **Les imports suivent** : valider un élément Java ajoute son import, et une seule annulation retire les deux.
- **Un serveur lent le signale** : une ligne comme « En attente de Pyright… » s’affiche jusqu’à l’arrivée de sa réponse.
- **Le texte fantôme dans la prose** termine le mot en cours de frappe, en texte brut et en Markdown, sous forme de suffixe discret ; Tab l’accepte.

La complétion apparaît pendant la frappe. Pour la demander, appuyez sur `C-M-i` ou `M-/` dans le jeu de raccourcis Emacs, ou sur `Ctrl+Space` dans les autres.

**Activé par défaut.** Désactivez la complétion dans **Paramètres → Complétion**, où les mots, les extraits et les mots-clés Mermaid ont chacun leur propre interrupteur. Consultez le [guide des langages](/docs/languages/#autocomplete).
