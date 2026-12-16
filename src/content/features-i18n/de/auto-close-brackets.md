---
title: "Automatisches Schließen & Klammerpaare"
summary: "Die Eingabe von <code>([{</code> oder Anführungszeichen fügt das Gegenstück ein, Übertippen überspringt es, eine Auswahl wird umschlossen und Rücktaste entfernt ein leeres Paar. Die Klammer neben dem Cursor wird mit ihrem Gegenstück hervorgehoben."
description: "Klammern und Anführungszeichen schließen sich beim Tippen, lassen sich übertippen, umschließen eine Auswahl und werden paarweise gelöscht. Die Klammer am Cursor zeigt ihr Gegenstück."
alt: "Ein Python-Skript, in dessen letzter Zeile automatisch geschlossene Klammern und Anführungszeichen den Cursor umgeben"
source: "db57c8bfcc00"
---

Klammern und Anführungszeichen kümmern sich um sich selbst: Das schließende Zeichen erscheint, sobald Sie das öffnende tippen, und Sie haben nie eins zu viel oder zu wenig.

- **Schließt beim Tippen.** Die Eingabe von `(`, `[`, `{`, `"`, `'` oder `` ` `` fügt das Gegenstück hinzu und lässt den Cursor dazwischen.
- **Übertippt das schließende Zeichen**, wenn es direkt neben dem Cursor steht, sodass es nicht schadet, es selbst zu tippen.
- **Umschließt eine Auswahl**, wenn Sie bei markiertem Text ein öffnendes Zeichen tippen.
- **Löscht paarweise.** Rücktaste in einem leeren Paar entfernt beide Hälften.
- **Bleibt aus dem Weg.** Eine Klammer wird nur dort gepaart, wo ein schließendes Zeichen hinpasst, daher ergibt `(` vor `foo` getippt `(foo`, und der Apostroph in `don't` bleibt unangetastet.
- **Kennt Python-Strings.** Ein Anführungszeichen nach einem Präfix wie `f` oder `rb` wird gepaart, und das dritte Anführungszeichen von `"""` fügt das schließende Dreifach-Anführungszeichen hinzu.
- **Zeigt das Gegenstück.** Steht der Cursor neben einer Klammer, werden sie und ihr Partner hervorgehoben.

Siehe den [Leitfaden zu Klammern und Anführungszeichen](/docs/editing/#brackets-and-quotes).
