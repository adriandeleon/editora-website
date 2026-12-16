---
title: "Intelligente Einrückung"
summary: "<kbd>Enter</kbd> setzt die nächste Zeile dorthin, wo die Sprache sie erwartet, schließende Zeichen richten sich an ihren öffnenden aus, und die Rücktaste entfernt eine Einrückung mit einem Druck."
description: "Einrückung je Sprache bei Enter und beim Tippen eines schließenden Zeichens, hängende Einzüge nach PEP 8 für Python und eine Rücktaste, die die Einrückung mit einem Druck entfernt."
alt: "Eine Python-Datei, deren neue Zeile unter einer for-Anweisung automatisch eingerückt ist"
source: "f102d5a86747"
---

Sie verbringen weniger Zeit mit Leerraum: Jede neue Zeile beginnt auf der richtigen Tiefe für die Sprache, in der Sie schreiben, und die Rücktaste entfernt eine Einrückung mit einem Druck.

- **Enter behält die Einrückung** der aktuellen Zeile und fügt eine Ebene hinzu nach einem Blockanfang wie `{`, einem abschließenden `:` in Python oder YAML, `do` oder `then` in der Shell oder einem öffnenden Tag.
- **Paare werden aufgeteilt.** Enter zwischen `{` und `}` setzt den Cursor auf eine eingerückte Zeile, und das schließende Zeichen rutscht darunter.
- **Schließende Zeichen richten sich aus.** Das Tippen von `)`, `]`, `}` oder einem schließenden Schlüsselwort wie `end`, `fi` oder `done` rückt die Zeile zurück auf die Höhe ihres Gegenstücks.

## In jeder Sprache

- **Python** folgt PEP 8: `else`, `except` und `finally` richten sich an ihrem `if` oder `try` aus, Enter nach `return` oder `pass` geht eine Ebene zurück, und eine offene Klammer ergibt einen hängenden Einzug. **Tab** gibt einer Zeile die Einrückung, die Enter ihr geben würde.
- **Shell-Skripte** rücken so ein, wie shfmt sie anordnet: `case`-Rümpfe werden eingerückt, `fi`, `done` und `esac` richten sich aus, und das schließende Wort eines Here-Documents bleibt am Rand, damit bash es noch findet.
- **Sprachen mit geschweiften Klammern** wie Java, JavaScript und TypeScript rücken einen `case`-Rumpf ein, die einzelne Anweisung unter einem `if` ohne Klammern, das nächste Argument eines offenen Aufrufs und eine `.`-Aufrufkette. Enter innerhalb von `/** … */` setzt ihn mit ` * ` fort.

## Rücktaste und Einrückungsstil

- **Intelligente Rücktaste** entfernt die gesamte Einrückung einer Zeile mit einem Druck und springt auf einer leeren, automatisch eingerückten Zeile zurück ans Ende der Zeile darüber. In Python und YAML, wo Einrückung zur Syntax gehört, entfernt sie eine Ebene nach der anderen.
- **Tabs oder Leerzeichen** werden aus der Datei gelesen. Eine Python-Datei, die sie so mischt, wie Python es ablehnt, zeigt „gemischter Einzug“ in der Statusleiste.

Siehe den [Leitfaden zum Bearbeiten](/docs/editing/#auto-indent).
