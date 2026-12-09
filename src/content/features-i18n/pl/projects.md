---
title: "Projekty"
summary: "Obszary robocze oparte na jednym folderze, każdy we <strong>własnym oknie</strong> z własną zapisaną sesją, przeglądane jako drzewo plików lub na Mapie projektu, z ustawieniami, które zespół może zatwierdzić w repozytorium."
description: "Projekty oparte na jednym folderze, każdy we własnym oknie z zapisaną sesją, drzewem plików i Mapą projektu, z ustawieniami, które zespół może zatwierdzić."
alt: "Plik Javy otwarty w projekcie Editora, z folderami projektu w drzewie Projekt po prawej i menu Git na pasku menu"
source: "86be4cbc982f"
---

Projekt to folder, który otwiera się we własnym oknie i pamięta, w jakim stanie go zostawiłeś, więc przełączanie się między repozytoriami nigdy nie miesza ich plików, kart ani ustawień.

## Jedno okno na projekt

- **Otwórz folder** skrótem `C-x C-p` w mapie klawiszy Emacs albo poleceniem **Projekt: Otwórz folder…** w palecie; przełączaj się skrótem `C-x p` lub poleceniem **Projekt: Przełącz…**.
- **Własna sesja**: wracają otwarte pliki z kursorami i przypięciami, aktywna karta, zwinięcia, układ [grup edytora](/features/editor-groups/) i okna narzędzi.
- **Własny zakres**: wszystko w oknie działa na jego projekcie, a zakładki, notatki i [konfiguracje uruchamiania](/features/run-configurations/) należą do niego.
- **Zdalne foldery** też są projektami: [folder na serwerze](/features/remote-sftp/) dostaje własne okno, karty i zaufanie.
- **Zamknięcie** projektu przywraca sesję globalną.

## Drzewo i mapa

Okno narzędzi Projekt pokazuje folder jako drzewo, z zaznaczaniem wielu elementów, przenoszeniem przez przeciąganie i oczekiwanymi akcjami na plikach. Jego przycisk **Mapa** otwiera ten sam projekt na [Mapie projektu](/features/project-map/), a oba widoki mają wspólne menu kontekstowe, więc Nowy, zmiana nazwy, Historia lokalna, zakładki, Git i reszta działają w każdym z nich.

Aby zacząć projekt od archetypu lub szablonu, zobacz [Zakładanie projektu](/features/starting-a-project/).

## Ustawienia do zatwierdzenia w repozytorium

Projekt może zawierać plik `.editora/settings.json`, którego wartości zastępują twoje dla każdego, kto go otworzy:

- **Edycja**: wcięcia, rozmiar tabulacji, linijki, zawijanie, białe znaki na końcu wierszy, końcowy znak nowego wiersza i język sprawdzania pisowni.
- **Narzędzia**: polecenie uruchamiane przez każde narzędzie budowania, programy debuggerów Javy, Pythona i JavaScriptu oraz JDK i narzędzia budowania używane przez projekt.
- **Serwery języka**: który z nich działa dla danego języka i czy w ogóle działa.

Jedno repozytorium może wtedy używać wcięć z dwóch spacji i serwera z JDK 17, a inne tabulatorów i JDK 25, bez przełączania żadnego globalnego ustawienia. Wartości obowiązują, gdy folder jest zaufany, a `.editorconfig` nadal ma pierwszeństwo. W oknie projektu Ustawienia przełączają się u góry między **Wszystkie projekty** a **Ten projekt**, a **Projekt: Edytuj ustawienia projektu…** tworzy plik z przykładem. Wygląd, mapa klawiszy i czcionki pozostają osobiste.

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → Obszar roboczy** (**Włącz projekty**). Zobacz [przewodnik po projektach](/docs/workspace/#projects).
