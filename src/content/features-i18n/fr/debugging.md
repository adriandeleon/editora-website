---
title: "Débogage (DAP)"
summary: "Un débogage complet pour Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart et Lua : points d’arrêt, pas à pas (entrer, passer, sortir), espions, modification de valeurs, exécution jusqu’au curseur, valeurs en ligne, historique de débogage et console interactive."
description: "Déboguez 20 langages via le Debug Adapter Protocol : points d’arrêt de tous types, pas à pas, espions, valeurs en ligne, historique de débogage et vues de la mémoire."
alt: "Un programme Java en pause sur un point d’arrêt, avec des valeurs en ligne ainsi que la pile d’appels et les variables de la fenêtre Débogage"
source: "776cb181886f"
---

Arrêtez un programme là où il déraille, lisez ses valeurs et avancez pas à pas, dans une seule fenêtre Débogage qui fonctionne de la même façon dans tous les langages.

## Démarrer une session

**Débogage : Démarrer / Continuer** correspond à `C-c C-d d` dans le jeu de raccourcis Emacs et à `F5` dans les jeux CUA, Sublime Text et VS Code (consultez les [raccourcis clavier](/keybindings/) pour IntelliJ IDEA). La commande compile d’abord et s’arrête en cas d’erreurs de compilation.

- **Déboguer le fichier**, dans le menu contextuel de l’éditeur, débogue le fichier dans lequel vous êtes.
- **Déboguer le test au curseur** débogue un seul test, avec JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit et la plupart des autres frameworks.
- **Les applications web** se déboguent telles qu’elles sont servies : Django, Flask, FastAPI, Rails, PHP et Electron.
- **Déboguer dans le navigateur…** ouvre une page dans Chrome, Edge ou Firefox sous le débogueur.
- **Le `launch.json` de VS Code** démarre comme dans VS Code, compounds et `preLaunchTask` compris.
- **Plusieurs sessions** tournent en même temps, chacune dans son propre onglet.
- **Attacher à un processus…** liste les programmes de cette machine que vous pouvez déboguer, et Arrêter laisse tourner celui que vous avez choisi.
- **S’attacher à un programme distant…** débogue un programme C, C++ ou Rust sous gdbserver ou lldb-server sur une autre machine, et **S’attacher à un Delve distant…** un programme Go sous Delve.
- **Ouvrir un core dump…** ouvre ce qu’a laissé un programme Go, C, C++ ou Rust qui a planté.

## Poser des points d’arrêt

**Débogage : Activer/désactiver le point d’arrêt** correspond à `C-c C-b` dans le jeu de raccourcis Emacs et à `F9` dans les jeux CUA, Sublime Text et VS Code.

- **Des conditions et des nombres de passages** décident du moment où un point d’arrêt s’arrête, et un point d’arrêt **temporaire** se supprime une fois atteint.
- **Les logpoints** affichent un message sans s’arrêter ; Maj+clic dans la marge en ajoute un.
- Les points d’arrêt **déclenchés** attendent qu’un autre soit atteint, et ceux **d’enregistrement** notent l’arrêt et laissent le programme continuer.
- **Les points d’arrêt en ligne** s’arrêtent à la position du curseur dans une ligne, et non au début de la ligne.
- **Les points d’arrêt de lambda, de méthode et de champ** s’arrêtent dans une lambda, à l’entrée d’une méthode Java ou quand un champ change.
- **Les points d’arrêt sur exceptions** s’arrêtent sur les exceptions que vous indiquez, comme `java.io.*`, et une carte sous la ligne qui l’a levée montre ce qui a été levé.
- **Les filtres** limitent un point d’arrêt à certains threads, à certains appelants ou à un objet marqué.
- **Les groupes** activent ou désactivent ensemble un ensemble de points d’arrêt, et **l’export et l’import** permettent de les partager.

## Avancer dans le code

- **Entrer, Passer par-dessus et Sortir**, avec la durée de chaque pas affichée après la ligne.
- **Exécuter jusqu’au curseur**, ou **Forcer l’exécution jusqu’au curseur** en passant tous les points d’arrêt.
- **Ne pas entrer ici…** fait passer « Entrer » par-dessus une classe, un paquet, un module ou un fichier.
- **Entrer de façon ciblée…** choisit l’appel dans lequel entrer, et **Redémarrer le cadre** relance une fonction.
- **Le remplacement de code à chaud** charge une modification Java enregistrée dans le programme en cours d’exécution.
- **Pas en arrière** fait revenir C et C++ en arrière sous GDB une fois **Débogage : Enregistrer l’exécution** activé.
- **Mettez en pause ou reprenez un seul thread** pendant que les autres continuent.

## Inspecter les valeurs

- **Les valeurs en ligne** accompagnent chaque ligne pendant la pause, et un survol déplie une valeur sous forme d’arbre.
- **L’arbre Variables** met en évidence ce que le dernier pas a changé et permet de modifier une valeur sur place.
- **Évaluer une expression** exécute du code dans le cadre arrêté, dans sa propre fenêtre ou avec Alt+clic.
- **La console de débogage** déplie les champs d’un objet sur place et replie `console.group`.
- **Les espions et les valeurs épinglées** se mettent à jour à chaque arrêt ; une valeur épinglée se place en fin de ligne.
- **Automatiques** liste les valeurs qu’utilise la ligne arrêtée, et une sortie de fonction montre la valeur de retour là où le débogueur la fournit.
- **Afficher la valeur en** affiche un nombre en hexadécimal, en binaire, en octal ou sous forme de caractère.
- **Les rendus de type** affichent un type à votre façon, par exemple un `Money` sous la forme `12.50 EUR`.
- **Afficher en tableau** ouvre une liste ou une map sous forme de tableau triable, et un DataFrame pandas ou un tableau numpy avec ses lignes.
- **Marquer l’objet** attribue une étiquette à un objet, et **Afficher en JSON ou XML** met en forme une chaîne.

## Revenir en arrière et creuser

- **L’historique de débogage** montre un arrêt précédent tel qu’il était, avec sa pile, ses valeurs et ses espions.
- **Vidage des threads** montre la pile de chaque thread, même dans un programme bloqué, et **Piles parallèles** les dessine en un seul arbre.
- **Les vues Désassemblage et Mémoire** avancent instruction par instruction et modifient des octets en C, C++, Rust et Go.
- **Sources chargées** ouvre du code sans fichier, comme du code `eval`, là où il s’arrête.

## Langages et adaptateurs

Le débogueur de chaque langage s’installe séparément : sa carte dans **Paramètres → Débogage** indique s’il est trouvé et propose **Installer…**. **Débogage : Modifier les adaptateurs de débogage** ajoute tout autre débogueur qui parle le Debug Adapter Protocol. Chaque page sous [Langages](/docs/languages/) indique ce que prend en charge son débogueur.

**Activé par défaut.** Désactivez le débogage dans **Paramètres → Débogage**. Consultez le [guide du débogage](/docs/debugging/#start-debugging).
