---
title: "Podświetlanie składni"
summary: "Gramatyki TextMate dla dziesiątek języków, od Javy, Pythona, Rusta i Go po Astro, SQL i Markdown, z kolorowaniem par nawiasów i wykrywaniem języka z shebangu."
description: "Dokładne podświetlanie dziesiątek języków, które nigdy nie spowalnia pisania, z językiem rozpoznawanym z shebangu lub modeline i kolorowaniem par nawiasów."
alt: "Klasa Javy w motywie Editora Light, ze słowami kluczowymi, typami, ciągami znaków i komentarzami we własnych kolorach"
source: "b256002271b7"
---

Dokładne kolory sprawiają, że kod czyta się szybciej, a błędy łatwiej zauważyć. Editora podświetla dziesiątki języków gramatykami TextMate, w formacie używanym przez VS Code i Sublime Text, i nadąża z podświetlaniem za każdym naciśnięciem klawisza, nie spowalniając pisania.

## Właściwy język dla każdego pliku

- **Dziesiątki języków**: Java, Python, Rust, Go, C i C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown i wiele innych, a także formaty konfiguracji, takie jak YAML, TOML, INI i Dockerfile.
- **Pliki mieszane** podświetlają każdą część w jej własnym języku: frontmatter, HTML i CSS w Astro korzystają z oficjalnej gramatyki Astro.
- **Plik bez wymownej nazwy** bierze język z shebangu, takiego jak `#!/usr/bin/env bash`, albo z modeline Vima lub Emacsa.
- **Wybór języka na pasku stanu** ustawia go ręcznie, a serwer języka, Uruchom i ikona karty się do niego dostosowują.
- **Znane nazwy plików** otwierają się we właściwym języku bez rozszerzenia, na przykład `.bashrc`, `.envrc`, `requirements.txt` i pliki `BUILD` Bazela.

## Poprawnie i szybko

- **Ze stanem**: stan gramatyki przechodzi z wiersza na wiersz, więc komentarze blokowe, heredoki i ciągi wielowierszowe mają poprawne kolory.
- **Przyrostowo**: edycja ponownie tokenizuje tylko od zmienionego wiersza, w tle, więc duży plik pozostaje responsywny.
- **Z motywem**: kolory tokenów podążają za wybranym motywem edytora.

## Kolorowanie par nawiasów

Każda para `()`, `[]` i `{}` jest zabarwiona według głębokości zagnieżdżenia, więc „jak głęboko jestem?” widać bez liczenia. Wyróżnienie pasującego nawiasu odpowiada na pytanie „gdzie zamyka się *ten*?”, a oba efekty łączą się na tym samym znaku. Nawiasy wewnątrz ciągów znaków i komentarzy są pomijane, więc zabłąkany `{` w ciągu nie przesuwa kolorów wszystkich nawiasów poniżej.

**Domyślnie włączone.** Kolorowanie par nawiasów wyłączysz w **Ustawienia → Edytor**. Zobacz [przewodnik po językach](/docs/languages/#syntax-highlighting).
