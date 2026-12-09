---
title: "Diff i scalanie"
summary: "Porównuj pliki, foldery, łatki i zmiany Git obok siebie lub w widoku ujednoliconym, stosuj zmiany blok po bloku i rozwiązuj konflikty scalania w trzech stronach."
description: "Diffy obok siebie i ujednolicone dla plików, folderów, łatek i zmian Git, z wyróżnianiem słów, akcjami na blokach zmian i trójstronnym rozwiązywaniem konfliktów."
alt: "Plik Javy obok swojej wersji z HEAD, z podświetlonym zmienionym wierszem i słowami"
source: "c7dbb1be7dc9"
---

Zobacz dokładnie, co się zmieniło, weź te części, które chcesz, i rozwiązuj konflikty scalania bez ręcznej edycji znaczników konfliktu.

## Porównuj wszystko

- **Plik z Git**: **Diff: Porównaj z HEAD** (`C-x v =` w mapie klawiszy Emacs) albo z commitem, gałęzią lub tagiem. Niezapisane zmiany są uwzględniane.
- **Dwa pliki lub dwa foldery** albo plik ze schowkiem lub z pustym tekstem.
- **Cały zestaw zmian**: wszystkie zmiany w poczekalni lub w drzewie roboczym albo plik `.patch` otwierają się jako jeden przegląd, przez który przechodzisz plik po pliku.

## Czytaj zmiany

- **Obok siebie lub w widoku ujednoliconym**, ze zmienionymi słowami podświetlonymi wewnątrz każdego wiersza i przeglądem całego pliku przy prawej krawędzi.
- **Odfiltruj szum**: ignoruj białe znaki lub wielkość liter, zwijaj niezmienione wiersze, zawijaj długie wiersze albo zamień strony.
- **Wyrównuj powiązane wiersze** inteligentnym wyrównaniem, tak aby zmieniony wiersz stał obok swojej starej wersji, nawet gdy wokół niego wstawiono lub usunięto wiersze.
- **Analiza kodu po obu stronach**: podpowiedź po najechaniu, Przejdź do definicji, Znajdź odwołania i Pokaż na Mapie działają w diffie, także na wierszach samej rewizji.
- **Przeglądaj kilka plików po kolei**: najpierw źródła, potem testy, konfiguracja i dokumentacja, a pliki generowane schowane na bok. Oznacz każdy plik jako obejrzany albo poproś AI o omówienie.
- **Komentuj podczas czytania**: dodawaj komentarze przeglądu do wierszy po stronie Twojego pliku, tak jak w edytorze. Zobacz [Git](/features/git/).

## Zastosuj to, co chcesz

- **Przejmij zmianę** do swojego pliku akcjami na marginesie, z których każdą można cofnąć, albo edytuj szkic wyniku i go zapisz.
- **Pracuj z Git** z poziomu diffu: dodaj do poczekalni, usuń z poczekalni lub cofnij blok zmian albo pojedynczy wiersz, skopiuj blok zmian lub otwórz zmieniony wiersz w edytorze.
- **Eksportuj** porównanie jako łatkę.

## Rozwiązuj konflikty

**Scalanie: Rozwiąż konflikty** otwiera trójstronne rozwiązywanie konfliktów z bazy Git, wersji naszej i ich. Zgodne zmiany łączą się same, każdy pozostały konflikt oferuje Nasze, Ich, Oba lub Bazę, a pełne rozwiązanie zapisuje plik i dodaje go do poczekalni. Zmiany w sąsiednich wierszach liczą się jako jeden konflikt, tak jak w Git, więc nic nie zostaje scalone poza Twoim wzrokiem.

Zobacz [przewodnik po diffie i scalaniu](/docs/diff-merge/).
