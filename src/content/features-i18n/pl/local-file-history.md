---
title: "Historia lokalna"
summary: "Migawki Twoich plików w czasie, robione przy zapisie, autozapisie i przed przeładowaniem z zewnątrz, dzięki którym porównasz lub przywrócisz wcześniejszą wersję bez Git."
description: "Migawki plików przy zapisie, autozapisie i przeładowaniu z zewnątrz, by porównać lub przywrócić wcześniejszą wersję, z etykietami i odzyskiwaniem usuniętych plików. Bez Git."
alt: "Okno Historia lokalna: zapisane wersje pliku Javy, z jedną porównaną z bieżącym tekstem"
source: "f29229a993b6"
---

---
---
Editora przechowuje wcześniejsze wersje Twoich plików na tym komputerze, więc złą zmianę, stracone popołudnie czy przypadkowe usunięcie można odwrócić nawet w folderze, który nie jest w Git.

## Co przechowuje

- **Każdy zapis i autozapis** staje się rewizją, a wersja, od której zaczęła się sesja, też jest zachowywana.
- **Zanim cokolwiek zastąpi Twój tekst**: zmiana z zewnątrz, przywrócenie, Zamień w plikach, zapis agenta AI czy odrzucenie zmian w Git najpierw zachowują kopię.
- **Usunięte pliki**: usunięcie pliku w Editorze najpierw robi jego migawkę, więc można go przywrócić.

## Spójrz wstecz i przywróć

- **Okno Historia lokalna** otwiera się skrótem `M-g l` w mapie klawiszy Emacs, `Alt+Shift+H` w pozostałych (`Ctrl+Cmd+H` w macOS) i wymienia rewizje pliku z informacją, kiedy i dlaczego każda została zapisana.
- **Porównaj** dowolną rewizję z bieżącym plikiem obok siebie, a diff podąża za Twoimi zmianami.
- **Przywróć** całą rewizję albo skopiuj z powrotem pojedyncze zmiany strzałkami w diffie. Oba działania można cofnąć i nic nie jest zapisywane, dopóki nie zapiszesz pliku.
- **Etykiety**: **Historia lokalna: Nadaj etykietę…** nazywa moment, na przykład „przed refaktoryzacją”, a wersje z etykietą są przechowywane dłużej.
- **Historia lokalna: Ostatnie zmiany…** wymienia najnowsze rewizje projektu ze wszystkich plików.
- **Historia folderu**: kliknij prawym przyciskiem folder w drzewie Projekt, aby zobaczyć każdy plik w nim, usunięte przekreślone, i przywrócić któryś z nich.

Historia podąża za plikiem, gdy zmieniasz jego nazwę lub go przenosisz, a stare rewizje są usuwane według ustawionych przez Ciebie limitów.

**Domyślnie włączona.** Wyłącz w **Ustawienia → Obszar roboczy → Historia lokalna**. Zobacz [przewodnik po historii lokalnej](/docs/local-history/).
