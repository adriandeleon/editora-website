---
title: "Diagramy jako kod"
summary: "Podgląd w 3 trybach dla plików Graphviz DOT (<code>.dot</code>/<code>.gv</code>) i PlantUML (<code>.puml</code>) przez narzędzia CLI <code>dot</code> / <code>plantuml</code>, z eksportem do SVG / PNG / PDF."
description: "Pliki Graphviz DOT i PlantUML dostają widoki Edytor, Podział i Podgląd renderowane przez dot i plantuml, z eksportem do SVG, PNG i PDF."
alt: "Plik Graphviz DOT w widoku podzielonym, z wyrenderowanym grafem obok źródła"
source: "1259d8e59451"
---

Trzymaj diagramy architektury i UML jako zwykły tekst w repozytorium i oglądaj je narysowane obok źródła podczas edycji.

- **Graphviz i PlantUML.** Pliki `.dot` i `.gv` oraz `.puml` i `.plantuml` dostają widoki Edytor, Podział i Podgląd, rysowane przez narzędzia `dot` i `plantuml`.
- **Szybkie odświeżanie.** Niezmieniony diagram nie jest rysowany ponownie, a powiększenie skaluje obraz.
- **Eksportuj** diagram do SVG, PNG lub PDF poleceniem **Diagram: Eksportuj (SVG/PNG/PDF)** albo go wydrukuj.
- **Bezpieczne otwieranie.** PlantUML działa w piaskownicy, więc diagram nie może wciągnąć lokalnych plików ani adresów URL.

Nic się nie pojawi, dopóki narzędzia nie zostaną znalezione. Zainstaluj je menedżerem pakietów, na przykład `brew install graphviz plantuml`; **Ustawienia → Diagramy** pokazują, czy każde z nich zostało znalezione.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Diagramy**. Zobacz [przewodnik po diagramach](/docs/diagrams/).
