---
title: "Doctor"
summary: "Ekran kondycji każdego zewnętrznego narzędzia, którego używa Editora: co znalazła, w jakiej wersji i gdzie. Problemy są na początku, z przyciskiem <strong>Zainstaluj…</strong> lub <strong>Włącz</strong> tam, gdzie Editora może je naprawić."
description: "Doctor sprawdza każde zewnętrzne narzędzie, z którego Editora może korzystać, pokazuje, co znalazł, w jakiej wersji i pod jaką ścieżką, oraz instaluje lub włącza to, czego potrzebujesz."
alt: "Doctor pokazujący Git, GitHub CLI, ripgrep i narzędzia do diagramów jako znalezione, z ich wersjami"
source: "c635359f6222"
---

Editora korzysta z narzędzi zainstalowanych na Twoim komputerze, zamiast dołączać własne kopie. Doctor pokazuje na jednej karcie, co znalazła, w jakiej wersji i gdzie to leży, oraz pomaga naprawić to, czego brakuje.

Otworzysz go poleceniem **Widok: Doctor** z menu **Narzędzia** lub z palety, ze strony powitalnej albo przyciskiem **Otwórz Doctor** w dzienniku komunikatów.

## Co sprawdza

Doctor sprawdza Git i GitHub CLI, ripgrep, GnuPG, narzędzia do podglądu i diagramów, każdy włączony serwer języka, formatery i lintery, każdy adapter debugowania, interpretery używane przez Uruchamianie, narzędzia budowania, dostawcę i agenta AI, silnik kontenerów i WSL oraz każdą wtyczkę, której nie udało się wczytać. Wiersze są pogrupowane według obszarów, a obszar, w którym wszystko jest w porządku, zwija się do jednego wiersza.

## Liczy się tylko to, czego używasz

- **Najpierw problemy.** **Wymaga uwagi** na górze zbiera to, czego brakuje, i to, co zostało znalezione, ale jeszcze nie nadaje się do użytku, na przykład `gh` bez zalogowania albo JDK zbyt stary, by uruchomić plik.
- **Bez fałszywych alarmów.** Brakujące narzędzie liczy się tylko wtedy, gdy okno go potrzebuje: otwarty jest plik w danym języku, projekt ma plik znacznikowy narzędzia, taki jak `pom.xml` czy `go.mod`, albo ustawiono jego polecenie. W przeciwnym razie wiersz mówi **Nie zainstalowano**.
- **Zawsze aktualny.** Każde sprawdzenie bada komputer od nowa, a nagłówek podaje, kiedy zostało wykonane. W projekcie na hoście SSH, w WSL lub w kontenerze nagłówek informuje, że wiersze opisują ten komputer.

## Napraw z poziomu wiersza

- **Zainstaluj…** pobiera narzędzie, **Włącz** włącza wyłączoną funkcję, **Jak zainstalować** objaśnia kroki tam, gdzie Editora sama tego nie zrobi, a **Ustawienia…** otwiera stronę, na której się je konfiguruje.
- **Aktualizuj…** pojawia się, gdy serwer instalowany przez Editorę w przetestowanym wydaniu jest starszy niż to wydanie.
- **Sprawdź nowsze wersje** wyszukuje najnowsze wydania pozostałych narzędzi, tylko gdy go klikniesz, i wymienia je w sekcji **Dostępne aktualizacje**.
- **Kopiuj raport** kopiuje do schowka cały raport z wersją Editory, systemu i Javy, gotowy do zgłoszenia błędu.

Zobacz [przewodnik po Doctorze](/docs/doctor/#reading-the-report).
