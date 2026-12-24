---
title: "Pełne IDE"
summary: "Układ domyślny: pasek menu, pasek narzędzi, karty, okna narzędzi, margines, minimapa i pasek stanu, ze wszystkimi funkcjami dostępnymi."
description: "Domyślny układ Editory: pasek menu, pasek narzędzi, karty, okna narzędzi, margines, minimapa i pasek stanu, ze wszystkimi funkcjami dostępnymi."
alt: "Pełne IDE: plik Javy z drzewem Projekt po prawej i oknem Dziennik Git poniżej, z grafem commitów zwieńczonym przez v0.29.0 na master"
source: "ed9313d292e7"
---

Pełne IDE to układ, w którym Editora się uruchamia. Nic nie jest ukryte: pasek menu, pasek narzędzi, pasek kart, ścieżka nawigacyjna, margines, minimapa i pasek stanu są na ekranie, a okna narzędzi, takie jak Projekt, Dziennik Git, TODO i Wyjście, są zadokowane wokół edytora.

Część funkcji działa od razu po otwarciu folderu, a część czeka na swoje narzędzie albo na to, aż zaufasz folderowi:

- **Dostępne od początku:** [narzędzia budowania](/features/build-tools/), [podglądy](/features/previews/), [projekty](/features/projects/) i [Historia lokalna](/features/local-file-history/).
- **Po zainstalowaniu narzędzia:** [Git](/features/git/) i [GitHub](/features/github/), które korzystają z `git` i `gh`, [serwery języka](/features/lsp/) i [debugowanie](/features/debugging/). Plik, którego serwera brakuje, proponuje jego instalację, a serwery, które uruchamiałyby budowanie projektu, czekają, aż zaufasz folderowi.

Każdy element interfejsu można osobno pokazać lub ukryć z menu **Widok** albo w **Ustawienia → Interfejs**. Aby zmienić całe okno, użyj jednego z pozostałych trzech sposobów pracy z edytorem: [tryb Zen](/features/zen-mode/) i [tryb eksperta](/features/expert-mode/) ukrywają części interfejsu, a wszystkie funkcje zostawiają działające, a [tryb uproszczonego interfejsu](/features/simple-ui-mode/) ukrywa więcej i dodatkowo wyłącza cięższe funkcje.

Zobacz [przewodnik po elementach okna](/docs/workspace-layout/#window-chrome).
