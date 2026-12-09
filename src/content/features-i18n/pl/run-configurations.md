---
title: "Konfiguracje uruchomienia"
summary: "Zapisz, jak uruchamia się klasa główna, skrypt, program, cel make lub skrypt npm, z argumentami, środowiskiem i krokiem przed uruchomieniem, a potem uruchamiaj lub debuguj go z paska narzędzi i udostępniaj w projekcie."
description: "Zapisz, jak uruchamia się klasa główna, skrypt, cel make lub skrypt npm, z argumentami, środowiskiem i krokiem przed uruchomieniem, i udostępnij to w projekcie."
alt: "Konfiguracja uruchomienia skryptu Pythona: skrypt, interpreter, argumenty, folder roboczy, konsola i Uruchom na"
source: "3f163e396522"
---

---
---
Konfiguracja uruchomienia zapisuje, jak coś się uruchamia, więc wybierasz ją na pasku narzędzi i naciskasz **Uruchom** lub **Debuguj**, zamiast ponownie wpisywać argumenty. Wybór jest zapamiętywany między uruchomieniami Editory, a konfigurację można udostępnić w projekcie.

## Co zawiera konfiguracja

- **Co uruchomić**: klasę główną, skrypt, program, cel make lub skrypt npm.
- **Argumenty i środowisko**: argumenty programu i VM oraz zmienne środowiskowe, gdzie `$NAME` jest rozwijane, a `@.env` wczytuje plik `.env`.
- **Środowisko uruchomieniowe**: JDK dla tej konfiguracji albo interpreter skryptu i jego opcje.
- **Folder roboczy**, względem katalogu głównego projektu.
- **Uruchom na**: ta maszyna albo jedno z [wdrożeń](/features/deployments/) projektu.

## Rodzaje

Wybierz **Typ** w **Uruchamianie: Edytuj konfiguracje uruchomienia…**:

- **klasa main Javy**, znaleziona przez serwer języka albo twoje budowanie Maven lub Gradle
- **skrypt Pythona** lub **moduł Pythona** (`python -m`)
- **skrypt Node.js** albo nazwany **skrypt npm** uruchamiany menedżerem pakietów projektu
- **skrypt powłoki**, uruchamiany według swojego shebangu
- skrypt lub program **Groovy**, **Kotlin**, **Clojure** lub **Scala**, na JDK konfiguracji
- program **C**, **C++**, **Go**, **Rust** lub **Dart**, budowany tak, jak buduje go Debugowanie
- **cel make**

Każdy rodzaj poza powłoką i make można debugować, a [konfiguracja złożona](/docs/debugging-sessions/#compounds) uruchamia kilka konfiguracji jednocześnie. Skrypt Bash debuguje się natomiast z jego własnej karty.

## Najpierw uruchom krok

Konfiguracja może wskazać polecenie do wykonania najpierw, na przykład budowanie lub generator kodu. **Niezerowy kod wyjścia przerywa uruchamianie**, więc nieaktualny plik binarny nigdy nie uruchomi się przypadkiem. Dla Javy Debugowanie używa tego kroku jako budowania.

## Udostępnij zespołowi

**Uruchamianie: Eksportuj konfiguracje do projektu** zapisuje je w `.editora/run-configurations.json`, aby zatwierdzić je w repozytorium obok [ustawień projektu](/features/projects/). **Uruchamianie: Importuj konfiguracje z projektu** scala je z powrotem **według nazwy**, więc dwukrotny import nigdy nie tworzy duplikatów, a zmiana wprowadzona przez kolegę aktualizuje tę, którą masz.

## Udogodnienia

- **Każda konfiguracja jest poleceniem** w palecie, więc może mieć własny skrót klawiszowy.
- **Uruchamianie: Dodaj konfigurację uruchomienia** wypełnia formularz na podstawie otwartego pliku: jego skrypt, klasę główną i nazwę.
- **Formularz pokazuje tylko pola**, których używa wybrany typ, a **Przeglądaj…** wybiera skrypt, klasę lub skrypt npm.
- **Niekompletna konfiguracja otwiera swój formularz** na polu, które trzeba jeszcze wypełnić.
- **Selektor na pasku narzędzi** pojawia się tylko w projekcie, w którym jest coś do uruchomienia.

Konfiguracje uruchomienia należą do [projektu](/features/projects/). Poza projektem uruchom plik przyciskiem ▶ na marginesie (zobacz [Uruchamianie plików](/features/run-files/)).

Zobacz [przewodnik po uruchamianiu programów](/docs/run-debug/#run-configurations).
