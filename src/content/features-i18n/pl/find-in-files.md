---
title: "Znajdź w plikach"
summary: "Wyszukiwanie i zamiana w całym projekcie z wynikami pogrupowanymi według plików, z uwzględnieniem niezapisanego tekstu, szybkie dzięki ripgrep, a do tego wyszukiwanie przyrostowe w pliku i AceJump."
description: "Wyszukiwanie i zamiana w całym projekcie z wynikami pogrupowanymi według plików, z ripgrep, gdy jest zainstalowany, także na hoście zdalnych folderów, oraz AceJump."
alt: "Znajdź w plikach przeszukujące projekt pod kątem \"themeFor\" przez ripgrep: 10 dopasowań w 6 plikach, pogrupowanych według plików"
source: "51f78f5c3fce"
---

Wyszukuj i zamieniaj w całym projekcie, łącznie z niezapisanymi zmianami, i dostawaj odpowiedzi szybko nawet w dużym repozytorium lub na serwerze.

## Przeszukaj projekt

- **Znajdź w plikach** otwiera się skrótem `C-S-f` w mapie klawiszy Emacs i `Ctrl+Shift+F` w pozostałych (`Cmd+Shift+F` w macOS), z dopasowaniami pogrupowanymi według plików.
- **Wielkość liter, wyrażenia regularne i całe słowa** oraz wzorce glob do uwzględniania i wykluczania zawężają wyniki.
- **Niezapisany tekst się liczy**: otwarte pliki są przeszukiwane w takiej postaci, jaką mają w edytorze, a nie na dysku.
- **Pomija szum**: to, co wyklucza `.gitignore`, każdy folder `node_modules`, pliki binarne i pliki powyżej 2 MB.
- **Szybkie dzięki ripgrep**, gdy jest zainstalowany. W [zdalnym folderze](/features/remote-sftp/) ripgrep hosta przeszukuje go jednym poleceniem.
- **Znajdź w plikach (okienko)** to szybkie wyszukiwanie obsługiwane z klawiatury, gdy nie chcesz otwierać okna narzędzi.

## Zamiana w plikach

**Zamień w plikach** przepisuje dopasowania po potwierdzeniu. Otwarte pliki zmieniają się w edytorze, gdzie działa Cofnij, a zamknięte pliki zachowują swoje końce wierszy.

## Szukaj w bieżącym pliku

- **Wyszukiwanie przyrostowe** skrótami `C-s` i `C-r` w mapie klawiszy Emacs, `Ctrl+F` w pozostałych (`Cmd+F` w macOS), podświetla każde dopasowanie i je zlicza.
- **Przejdź: AceJump**, `M-g j` w mapie klawiszy Emacs, oznacza etykietą każde widoczne miejsce, więc przeniesiesz tam kursor, wpisując etykietę.

Zobacz [przewodnik po wyszukiwaniu w plikach](/docs/navigation/#find-in-files).
