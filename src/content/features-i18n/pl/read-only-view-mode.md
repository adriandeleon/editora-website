---
title: "Tylko do odczytu / tryb podglądu"
summary: "Przełącz bufor w tryb tylko do odczytu, aby przeglądać bez edycji, z paskiem Tryb podglądu i przewijaniem stron klawiszami <kbd>Space</kbd>/<kbd>Backspace</kbd> jak w pagerze."
description: "Przełącz bufor w tryb tylko do odczytu, z paskiem i klawiszami pagera. Pliki od 200 000 wierszy lub 16 MB, bardzo długie wiersze i kod zminifikowany otwierają się w trybie podglądu."
alt: "Plik Javy w trybie podglądu, z bursztynowym paskiem i przyciskiem Włącz edycję"
source: "c30667f17414"
---

Czytaj plik bez ryzyka przypadkowej zmiany. W trybie podglądu pisanie i polecenia edycji są zablokowane, a podświetlanie, zwijanie, wyszukiwanie i kopiowanie działają dalej.

- **Przełączaj go** skrótem `C-x C-q` w mapie klawiszy Emacs albo poleceniem **Widok: Przełącz tylko do odczytu (tryb podglądu)** w palecie.
- **Pasek** nad edytorem informuje, że plik jest otwarty do przeglądania, z przyciskiem **Włącz edycję**, gdy plik jest zapisywalny.
- **Przewijaj jak w pagerze**: Spacja przewija o stronę w dół, a Backspace o stronę w górę.
- **Pliki bez prawa zapisu** otwierają się tylko do odczytu, a Zapisz pyta przed zastąpieniem takiego pliku.
- **Ogromne pliki otwierają się w trybie podglądu**: od 200 000 wierszy lub 16 MB, z wierszem liczącym milion znaków albo z kodem zminifikowanym. Pasek podaje powód.
- **Zapamiętywane dla każdego pliku**, więc plik ustawiony jako tylko do odczytu taki pozostaje.

Zobacz [przewodnik po trybie tylko do odczytu i trybie podglądu](/docs/editing/#read-only-and-view-mode).
