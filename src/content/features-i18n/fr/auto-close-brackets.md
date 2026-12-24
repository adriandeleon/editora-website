---
title: "Fermeture automatique et appariement des parenthèses"
summary: "Taper <code>([{</code> ou un guillemet insère le caractère fermant ; on le retape pour le sauter, on entoure une sélection, et Retour arrière efface une paire vide. La parenthèse à côté du curseur est mise en évidence avec sa correspondante."
description: "Parenthèses et guillemets se ferment pendant la frappe, se retapent par-dessus, entourent une sélection et s’effacent par paire. Celle au curseur montre sa correspondante."
alt: "Un script Python dont la dernière ligne contient des parenthèses et des guillemets fermés automatiquement autour du curseur"
source: "db57c8bfcc00"
---

Parenthèses et guillemets se gèrent tout seuls : le caractère fermant apparaît quand vous tapez l’ouvrant, et vous ne vous retrouvez jamais avec un caractère en trop ou manquant.

- **Fermeture pendant la frappe.** Taper `(`, `[`, `{`, `"`, `'` ou `` ` `` ajoute le caractère fermant et laisse le curseur entre les deux.
- **Le fermant se retape par-dessus** lorsqu’il se trouve à côté du curseur : le taper vous-même ne pose donc aucun problème.
- **Entoure une sélection** lorsque vous tapez un caractère ouvrant avec du texte sélectionné.
- **Suppression par paire.** Retour arrière dans une paire vide supprime les deux moitiés.
- **Reste discret.** Une parenthèse n’est appariée que là où un fermant peut aller : `(` tapé devant `foo` donne `(foo`, et l’apostrophe de `don't` est laissée tranquille.
- **Connaît les chaînes Python.** Un guillemet après un préfixe comme `f` ou `rb` est apparié, et le troisième guillemet de `"""` ajoute le triple guillemet fermant.
- **Montre la correspondance.** Lorsque le curseur est à côté d’une parenthèse, celle-ci et sa partenaire sont mises en évidence.

Voir le [guide Parenthèses et guillemets](/docs/editing/#brackets-and-quotes).
