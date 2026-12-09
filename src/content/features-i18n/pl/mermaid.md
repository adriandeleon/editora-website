---
title: "Diagramy Mermaid"
summary: "Renderuj diagramy Mermaid w Markdownie i w samodzielnych plikach <code>.mmd</code>, z lintowaniem na żywo i eksportem do SVG / PNG / PDF."
description: "Diagramy Mermaid renderowane przez mmdc w podglądzie Markdown i plikach .mmd, z lintowaniem na żywo przez maid i eksportem do SVG, PNG i PDF."
alt: "Schemat blokowy Mermaid w widoku Podział, z wyrenderowanym diagramem obok źródła"
source: "3cfa2b674133"
---

Rysuj schematy blokowe, diagramy sekwencji i wykresy jako tekst i oglądaj je wyrenderowane podczas pisania, w dokumentach Markdown i we własnych plikach.

- **W Markdownie** blok ` ```mermaid ` staje się diagramem w [podglądzie](/features/markdown-preview/), narysowanym dla jasnego lub ciemnego motywu podglądu.
- **W plikach `.mmd`** diagram ma widoki Edytor, Podział i Podgląd.
- **Lintowanie na żywo** podkreśla błędy podczas pisania, z dokładnym wierszem i kolumną, gdy zainstalowany jest linter `maid`.
- **Uzupełnianie** podpowiada słowa kluczowe Mermaid wewnątrz bloku.
- **Eksportuj** diagram do SVG, PNG lub PDF poleceniem **Mermaid: Eksportuj diagram (SVG/PNG/PDF)**. HTML wyeksportowany z Markdownu zawiera narysowane diagramy.

Diagramy rysuje polecenie `mmdc` i nic się nie pojawi, dopóki nie zostanie ono znalezione. Zainstaluj je przyciskiem **Zainstaluj…** w **Ustawienia → Mermaid**, gdzie widać, czy każde narzędzie zostało znalezione, a linter dodaj poleceniem `npm i -g @probelabs/maid`.

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → Mermaid**. Zobacz [przewodnik po Mermaid](/docs/markdown/#mermaid-diagrams).
