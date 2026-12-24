---
title: "Zawężanie w oknie Struktura"
summary: "Przechodź przez plik po jednej funkcji: przełącznik w oknie narzędzi Struktura zawęża edytor do klikniętego symbolu, a kliknięcie następnego przenosi tam."
description: "Czytaj plik po jednej deklaracji: okno Struktura zawęża edytor do wybranego symbolu, jak w Emacsie, z paskiem i przyciskiem Poszerz."
alt: "Zawężona metoda Javy: bursztynowy pasek mówi, że w zasięgu są wiersze od 39 do 62 z 74, z przyciskiem Poszerz, a obok okno Struktura"
source: "30e05b352bf9"
---

Długi plik łatwiej czytać po jednej funkcji. Włącz zawężanie w oknie narzędzi **Struktura**, a każdy wybrany symbol wypełni edytor sam, z resztą pliku usuniętą z widoku, dopóki nie poszerzysz.

## Przechodź przez plik

- **Przełącznik**: **Zawęź do regionu zwinięcia**, na końcu wiersza sortowania w oknie Struktura, zawęża edytor do bloku wybranego symbolu.
- **Następny symbol**: gdy przełącznik jest włączony, kliknięcie lub Enter na innym symbolu zawęża do niego, zamiast tylko tam przewijać.
- **Markdown** zawęża nagłówek do jego sekcji.
- **Z klawiatury**: `f` przełącza zawężanie, gdy konspekt ma fokus, a poleceniu **Struktura: Przełącz zawężenie do regionu zwinięcia** można przypisać klawisz w każdej mapie klawiszy.
- **Z [Mapy projektu](/features/project-map/)**: **Otwórz** na karcie deklaracji otwiera jej plik zawężony do tej deklaracji.

## Co oznacza zawężenie

- **Prawdziwe zawężenie, jak w Emacsie**: wyszukiwanie, zastępowanie, makra i Zaznacz wszystko widzą tylko region, a zapis nadal zapisuje cały plik.
- **Zawsze wiesz**: bursztynowy pasek podaje pokazane wiersze, na przykład *Zawężono do wierszy 32–36 z 81*, z przyciskiem **Poszerz**.
- **Własne numery wierszy pliku** zostają na marginesie, na pasku stanu i w konspekcie, a konspekt przyciemnia wiersze spoza regionu.
- **Poszerz w dowolny sposób**, aby zakończyć: przez pasek, plakietkę na pasku stanu lub `C-x n w` w mapie klawiszy Emacs. Skróty `C-x n` z [dziedzictwa Emacsa](/features/emacs-heritage/) też zawężają.
- **Podczas zawężenia** funkcje serwera języka są wstrzymane, a zakładki, notatki i punkty przerwania nie są zapisywane, dopóki nie poszerzysz.

Zobacz [przewodnik po modelu edycji Emacsa](/docs/editing/#the-emacs-editing-model).
