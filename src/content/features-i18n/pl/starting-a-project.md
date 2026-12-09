---
title: "Zakładanie projektu"
summary: "Zacznij projekt bez terminala: projekt Maven z archetypu, cały projekt z szablonu, repozytorium Git i dowolny z około sześćdziesięciu typów plików z już wpisanym właściwym pakietem."
description: "Utwórz projekt Maven z archetypu lub projekt z szablonu, wykonaj git init w folderze i dodawaj pliki jednego z około sześćdziesięciu typów z właściwym pakietem."
alt: "Lista Nowy projekt z szablonu z siedmioma dołączonymi szablonami, od HTML Page + CSS i Python Project po GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora nie tylko otwiera projekty, ale też je tworzy, więc nowy pomysł przechodzi od zera do działającego projektu bez wizyty w terminalu.

## Nowy projekt Maven

**Maven: Nowy projekt Maven…**, dostępne w menu Plik i w podmenu **Nowy ▸** folderu, buduje projekt z archetypu i otwiera go we własnym oknie.

- **Wybierz archetyp** spośród ośmiu dostarczanych z edytorem, które budują się na aktualnym JDK, albo użyj **Wczytaj pełny katalog…**, aby sięgnąć po cokolwiek z Maven Central.
- **Gotowy do uruchomienia**: tworzona jest konfiguracja uruchomienia dla klasy głównej, a sama klasa jest otwierana, więc [Uruchom](/features/run-files/) działa za pierwszym naciśnięciem.
- **Zaawansowane** ustawia wydanie Javy spośród zainstalowanych JDK i może zaktualizować zależności i wtyczki w wygenerowanym pom do najnowszych wersji.
- **Wewnątrz folderu innego projektu** też działa: zwykły projekt jar pozostaje nietknięty, a pom agregujący dostaje nowy projekt jako moduł.

## Nowy projekt z szablonu

**Projekt: Nowy projekt z szablonu…** zapisuje wieloplikowy [szablon](/features/file-templates/) w nowym folderze i otwiera go jako projekt, na głównym pliku szablonu.

- **Python Project** daje układ `src`, test, plik budowania i README, które prowadzi przez środowisko wirtualne i `pip install -e .`.
- **Node.js TypeScript Project** daje `package.json`, `tsconfig.json`, test i README.
- **Twoje własne** wieloplikowe szablony pojawiają się na tej samej liście.

## Git: Zainicjuj repozytorium

**Git: Zainicjuj repozytorium…** obejmuje folder kontrolą wersji, domyślnie katalog główny projektu, a pasek stanu [Git](/features/git/), okno Commit i znaczniki zmian pojawiają się od razu. Repozytorium wewnątrz innego jest odrzucane, bo prawie zawsze jest to pomyłka.

## Nowe pliki w dowolnym folderze

Podmenu **Nowy ▸** folderu oferuje około sześćdziesięciu typów plików, pogrupowanych według rodzin, od Javy i weba po dane, dokumentację i pliki budowania.

- **Właściwy pakiet**: **Nowy ▸ Java ▸ Klasa** w `src/main/java/demo` zapisuje `package demo;`, a `text.Slug` tworzy podpakiet.
- **Typ, o który chodziło**: `notes.json` w pozycji Plik tekstowy daje JSON, a nie `notes.json.txt`.
- **Bezpiecznie**: istniejący plik nigdy nie jest nadpisywany.

Zobacz [przewodnik po Maven](/docs/maven/#new-maven-project).
