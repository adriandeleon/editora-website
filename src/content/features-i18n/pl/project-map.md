---
title: "Mapa projektu"
summary: "Zobacz projekt jako <strong>mapę</strong>: foldery jako kolumny na płótnie, śledzony kod jako połączone karty, przegląd gałęzi, zależności i punkty zapalne oraz szlaki, które prowadzą zespół przez kod."
description: "Projekt jako mapa we własnym oknie: kolumny folderów na płótnie, karty z kodem, wywołujący i hierarchie jako połączone karty, punkty zapalne i szlaki."
alt: "Mapa projektu: kolumny folderów połączone krzywymi, zaznaczony plik Javy i jego kolumna Struktura"
source: "99e3e13bd762"
---

---
---
Mapa projektu rozkłada [projekt](/features/projects/) jako foldery na płótnie, z kodem otwartym w kartach obok nich, dzięki czemu możesz poznawać kod, śledzić łańcuch wywołań albo przeglądać gałąź, nie tracąc orientacji. Otwiera się we **własnym oknie**: `C-c o m` w mapie klawiszy Emacs, `Alt+Shift+1` w pozostałych (`Cmd+Shift+1` na macOS) albo przyciskiem **Mapa** w oknie narzędzi Projekt.

## Przeglądaj foldery

- **Kolumny** otwierają zawartość folderu w następnej kolumnie, a ścieżka, która tam prowadziła, zostaje na ekranie.
- **Łańcuchy z jednym dzieckiem**, takie jak `src/main/java/com/acme`, otwierają się jako jedna kolumna.
- **Przesuwaj i powiększaj** przeciąganiem i kółkiem myszy. Po oddaleniu kolumny zamieniają się w podpisane bloki, więc nawet duży projekt się mieści.
- **Pokaż** edytowany plik skrótem `C-c o r` w mapie klawiszy Emacs, `Alt+F1` w pozostałych.
- **Zapamiętane miejsca**: otwarte foldery, zaznaczenie, powiększenie i karty wracają po ponownym uruchomieniu.

## Czytaj kod w kartach

![Karta podglądu tylko do odczytu dla Shelf.java na Mapie projektu, otwarta za kolumną pliku i połączona z jego wierszem łącznikiem, z podświetloną składnią Javy, ostatnią zmianą pliku i przyciskami karty w nagłówku](/screenshots/docs/project-map-card.png "Karta podglądu otwiera się za kolumną pliku, połączona z jego wierszem.")

- **Karty podglądu** otwierają się z **oka** przy pliku: tylko do odczytu, podświetlone jak w edytorze, z niezapisanym tekstem i połączone ze swoim wierszem.
- **Karty deklaracji** pokazują jedną klasę lub metodę, wybraną z kolumny **Struktura** pliku.
- **Jak w edytorze**: kolory semantyczne, podpowiedzi inlay, problemy i liczniki użyć oraz margines, który ustawia punkty przerwania i uruchamia testy.
- **Notatki osobiste** są obok wierszy, do których należą; zaznacz wiersze w karcie, aby dodać [Notatkę osobistą](/features/bookmarks-notes/).

## Śledź kod

![Pokaż wywołujących jako karty dla Pricing.apply: wywołujący w Shelf.checkout i dwóch testach ShelfTest otwarci jako karty wokół Pricing.java, każdy połączony z nim przerywaną krawędzią opisaną „po nazwie”](/screenshots/map/references.png "Bez działającego serwera języka wywołujący są znajdowani po nazwie i krawędzie to sygnalizują.")

- **Przejdź do definicji i Znajdź użycia** wewnątrz karty odpowiadają kolejnymi kartami, każdą połączoną opisaną krawędzią.
- **Wywołujący, wywoływani i odwołania** otwierają się jako karty wokół deklaracji.
- **Hierarchie i Graf symboli** pokazują wywołujących, wywoływanych, nadtypy i podtypy metody jako karty do przejścia.
- **Serwer języka nie jest potrzebny**: odpowiada działający [serwer języka](/features/lsp/), a bez niego Editora dopasowuje nazwy i rysuje te krawędzie przerywaną linią.

## Przeglądaj i rozumiej kod

![Pokaż ostatnie zmiany w repozytorium Editory: wiersze zabarwione i podkreślone według częstości zmian, z podpowiedzią: 5 commitów w 90 dni, ostatni: Adrian De Leon, 2 tygodnie temu, oraz Właściciele: @adriandeleon z .github/CODEOWNERS](/screenshots/map/recent-changes.png "Mapa cieplna ostatnich zmian z liczbą commitów, ostatnim autorem i właścicielami w podpowiedzi.")

- **Przejrzyj zmiany** pokazuje każdy zmieniony plik i jego diff w jednej karcie albo wszystko, co zmienia twoja gałąź, tak jak pull request.
- **Zależności** pokazują, czego używa plik lub folder i co z niego korzysta, odczytane z wierszy importu bez budowania.
- **Metryki kodu** oceniają punkty zapalne: kod, który jest zarazem złożony i często zmieniany.
- **Ostatnie zmiany** barwią każdy wiersz według tego, jak często zmieniał się w ciągu 90 dni, i wskazują jego właścicieli z `CODEOWNERS`.
- **Przegląd projektu** podsumowuje README, budowanie, języki, punkty wejścia i testy przy pierwszej Mapie w sesji.

## Szukaj i filtruj

![Zmienione w Git z włączonym Ukryj niepasujące: zostają tylko zmienione pliki i prowadzące do nich foldery, z plakietką 65 wierszy ukrytych, licznikami pokazane/wszystkie w każdej kolumnie i wierszem N ukrytych pod każdą](/screenshots/map/filters.png "Zmienione w Git z Ukryj niepasujące: zostają tylko zmienione pliki i ich foldery, a każda kolumna liczy, co ukryła.")

- **Przeszukuj cały projekt** po nazwie lub ścieżce, `@` dla deklaracji albo `%` dla tekstu.
- **Filtry** zostawiają tylko pliki otwarte, niezapisane, zmienione w Git, z zakładkami, z notatkami lub z problemami. **Ukryj niepasujące** usuwa resztę.

## Zapisuj widoki i udostępniaj wycieczki

![Odtwarzany szlak: pasek pokazuje Przystanek 2 z 4, Pricing.discountFor, karta wyróżnia wiersze tej metody, a notatka przystanku jest przyklejona obok](/screenshots/map/trail.png "Szlak na drugim przystanku: karta pokazuje wiersze przystanku, a obok jest jego notatka.")

- **Zestawy robocze** przywracają dokładnie zapisany widok.
- **Szlaki** to wycieczki z przewodnikiem: karty jako przystanki, notatka przy każdym, odtwarzane skrótem `Ctrl+Right` (`Cmd+Right` na macOS). Są zapisywane w `.editora/map-trails/`, więc zespół może je zatwierdzić w repozytorium.
- **Drukuj, PDF i Eksportuj** obejmują całą Mapę.
- **Klawiatura**: każdy wiersz i przycisk to polecenie, któremu możesz przypisać skrót.

Zobacz [przewodnik po Mapie projektu](/docs/project-map/).
