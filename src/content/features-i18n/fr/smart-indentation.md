---
title: "Indentation intelligente"
summary: "<kbd>Enter</kbd> place la ligne suivante là où le langage l’attend, les fermetures s’alignent sur leurs ouvertures, et Retour arrière efface une indentation d’un seul appui."
description: "Indentation propre à chaque langage sur Entrée et à la frappe d’une fermeture, indentations suspendues PEP 8 pour Python, et un Retour arrière qui efface l’indentation d’un coup."
alt: "Un fichier Python dont la nouvelle ligne sous une instruction for est indentée automatiquement"
source: "f102d5a86747"
---

Vous passez moins de temps à corriger les espaces : chaque nouvelle ligne commence à la bonne profondeur pour le langage que vous écrivez, et Retour arrière retire une indentation d’un seul appui.

- **Entrée garde l’indentation** de la ligne courante, et ajoute un niveau après une ouverture de bloc comme `{`, un `:` final en Python ou en YAML, `do` ou `then` en shell, ou une balise ouvrante.
- **Les paires s’ouvrent en bloc.** Entrée entre `{` et `}` place le curseur sur une ligne indentée, la fermeture descendue en dessous.
- **Les fermetures s’alignent.** Taper `)`, `]`, `}` ou un mot-clé de fermeture comme `end`, `fi` ou `done` ramène la ligne au niveau de son ouverture.

## Dans chaque langage

- **Python** suit PEP 8 : `else`, `except` et `finally` s’alignent sur leur `if` ou `try`, Entrée après `return` ou `pass` remonte d’un niveau, et une parenthèse ouverte donne une indentation suspendue. **Tab** donne à une ligne l’indentation que donnerait Entrée.
- **Les scripts shell** s’indentent comme les dispose shfmt : le corps des `case` est indenté, `fi`, `done` et `esac` s’alignent, et le mot de fin d’un here-document reste dans la marge pour que bash le trouve encore.
- **Les langages à accolades** comme Java, JavaScript et TypeScript indentent le corps d’un `case`, l’instruction unique sous un `if` sans accolades, l’argument suivant d’un appel ouvert et une chaîne d’appels `.`. Entrée à l’intérieur de `/** … */` le prolonge avec ` * `.

## Retour arrière et style d’indentation

- **Le Retour arrière intelligent** efface toute l’indentation d’une ligne d’un seul appui, et sur une ligne vide auto-indentée revient à la fin de la ligne du dessus. En Python et en YAML, où l’indentation fait partie de la syntaxe, il retire un niveau à la fois.
- **Tabulations ou espaces** sont lus dans le fichier. Un fichier Python qui les mélange d’une façon que Python refuse affiche « indentation mixte » dans la barre d’état.

Voir le [guide de l’édition](/docs/editing/#auto-indent).
