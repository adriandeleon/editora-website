---
title: "Inteligentne podglądy plików"
summary: "Otwórz plik danych lub konfiguracji i zrozum go od razu: JSON, YAML, TOML i XML jako drzewa, pliki pom Mavena jako podsumowania, OpenAPI jako dokumentacja API, Markwhen jako osie czasu, a crontab, systemd czy Dockerfile zwykłym językiem."
description: "Czytelne podglądy: drzewa JSON, YAML, TOML i XML, pliki pom Mavena, dokumentacja OpenAPI, osie czasu Markwhen oraz crontab, systemd i Dockerfile opisane zwykłym językiem."
alt: "Plik konfiguracyjny YAML w widoku Podział: źródło po lewej, a po prawej jego drzewo danych z kluczami name, version, features i authors oraz ich wartościami z typami"
source: "1fcf5bd519ea"
---

Surowe pliki danych i konfiguracji trudno się czyta. Editora daje każdemu z nich podgląd, który pokazuje, co plik oznacza, w tych samych widokach Edytor, Podział i Podgląd co dla Markdownu.

## Dane i specyfikacje

- **Drzewa danych** dla JSON, YAML i TOML, zwijane i kolorowane według typu, oraz drzewo elementów dla XML.
- **Pliki pom Mavena jako podsumowanie**: współrzędne, zależności, wtyczki, właściwości i profile w wyrównanych kolumnach zamiast ogólnego drzewa XML. **Maven: Przełącz podsumowanie POM / widok XML** przełącza z powrotem.
- **Dokumentacja API** dla pliku OpenAPI 3 lub Swagger 2: punkty końcowe, oznaczenia metod, parametry, odpowiedzi i schematy, z przełącznikiem z powrotem do drzewa.
- **Osie czasu Markwhen** dla plików `.mw` i `.markwhen`, z widokiem kalendarza miesięcznego i eksportem do JSON.

## Pliki konfiguracyjne zwykłym językiem

- **crontab**: `30 2 * * 1-5` czyta się jako „O 02:30, od poniedziałku do piątku”, z czasami następnych uruchomień.
- **Jednostki systemd**, z następnymi wyzwoleniami timera `OnCalendar=`.
- **Konfiguracja SSH**, z podsumowaniem połączenia dla każdego hosta, oraz montowania **fstab**.
- **Dockerfile**, ze skrótem każdego etapu budowania, oraz przepływy pracy **GitHub Actions**, z ich wyzwalaczami i zadaniami.
- **Błędne wiersze są oznaczane**, więc podgląd wyłapuje też pomyłki.

## Przeglądarki

- **Pliki PDF** otwierają się w przeglądarce stron tylko do odczytu.
- **Pliki SVG** pozostają edytowalne i zyskują podgląd renderowany na żywo.
- **Pliki binarne** otwierają się jako zrzut szesnastkowy.

**Domyślnie włączone.** Podglądy danych, pom, SVG i konfiguracji wyłączysz pojedynczo w **Ustawienia → Edytor → Podglądy plików**. Zobacz [przewodnik po podglądach](/docs/previews/).
