---
title: "Szukaj wszędzie"
summary: "Jedna lista wyboru dla <strong>poleceń, plików i symboli</strong>. Wpisz nazwę tego, czego szukasz, zamiast najpierw wybierać, w której wyszukiwarce to jest. Przedrostek <code>&gt;</code>, <code>#</code> lub <code>@</code> zawęża wyniki, gdy już wiesz."
description: "Jedna lista wyboru dla poleceń, plików projektu i symboli, pogrupowanych według źródła. Przedrostek > (polecenia), # (pliki) lub @ (symbole) zawęża ją do jednego rodzaju."
alt: "Szukaj wszędzie dla \"theme\", z pasującymi plikami i symbolami w osobnych grupach"
source: "ef9ed9d1cad6"
---

Każda inna lista wyboru każe ci zdecydować, jakiego rodzaju rzeczy szukasz, zanim wpiszesz jej nazwę. Szukaj wszędzie pomija ten krok: wpisz nazwę, a polecenia, pliki projektu i symbole są przeszukiwane razem.

- **Otwieranie**: `M-S-x` w mapie klawiszy Emacs, `Ctrl+Shift+E` w pozostałych (`Cmd+Shift+E` na macOS).
- **Zawężaj, gdy wiesz**: zacznij od `>`, aby szukać tylko poleceń, `#` tylko plików lub `@` tylko symboli.
- **Pogrupowane wyniki**: polecenia, pliki i symbole mają własne grupy i sprawiedliwy udział w wierszach, więc tysiące symboli nigdy nie wypchną z listy tego jednego polecenia, którego szukałeś.
- **Najlepsza grupa pierwsza**: grupy są uporządkowane według najlepszego dopasowania, a nie według liczby dopasowań.
- **Uczy jak paleta**: puste zapytanie wypisuje wszystkie polecenia, polecenie wyłączonej funkcji jest wyszarzone razem z ustawieniem, które ją włącza, a opis wyróżnionego wiersza jest pod listą.
- **Serwer nie jest potrzebny**: symbole pochodzą z własnego [indeksu symboli projektu](/features/code-navigation/) Editory, więc działają bez zainstalowanego serwera języka.
- **Jeden skrót do wszystkiego**: **Skrót palety otwiera Szukaj wszędzie** w **Ustawienia → Interfejs → Selektory** przypisuje skrót palety do Szukaj wszędzie.

W [projekcie zdalnym](/features/remote-sftp/) wypisuje pliki z hosta i nie ma symboli.

Zobacz [przewodnik po nawigacji](/docs/navigation/#search-everywhere).
