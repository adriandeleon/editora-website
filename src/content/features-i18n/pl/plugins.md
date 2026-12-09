---
title: "Wtyczki"
summary: "Rozszerzaj edytor o polecenia, okna narzędzi i integracje. Instaluj z wbudowanego, podpisanego rejestru albo napisz własną (w Javie lub jako prosty manifest)."
description: "Dodawaj polecenia, skróty i okna narzędzi wtyczkami napisanymi w Javie lub zadeklarowanymi w manifeście, instalowanymi z podpisanego rejestru za twoją zgodą."
alt: "Lista Przeglądaj wtyczki z wtyczkami z rejestru, ich wersjami i opisami"
source: "98988844078a"
---

Wtyczki rozszerzają Editorę bez tworzenia jej forka. Wtyczka dodaje polecenia, skróty klawiszowe, okna narzędzi, pozycje menu edytora i segmenty paska stanu.

- **Napisz wtyczkę w Javie**, korzystając z niewielkiego API, albo **zadeklaruj ją** w manifeście `plugin.json` z folderami fragmentów kodu i szablonów.
- **Instaluj z rejestru** poleceniem **Wtyczki: Przeglądaj wtyczki**. Indeks rejestru jest podpisany, a każde pobranie jest sprawdzane z jego skrótem SHA-256. Przeglądaj go w sieci w [katalogu wtyczek](/plugins/).
- **Instaluj z pliku** poleceniem **Wtyczki: Zainstaluj z pliku…** dla lokalnego pliku `.zip`.

## Kontrola pozostaje u ciebie

Wtyczki nie działają w piaskownicy, więc instaluj tylko te, którym ufasz. Editora pomaga ci zdecydować:

- **Najpierw pyta.** Okno zgody wymienia kod wtyczki, uruchamiane przez nią polecenia zewnętrzne i skróty, które zastępuje. Nic nie zostanie zainstalowane, dopóki się nie zgodzisz.
- **Pyta ponownie**, gdy aktualizacja zmienia kod, polecenia lub skróty, na które się zgodziłeś.
- **Polecenia wbudowane są bezpieczne.** Polecenia wtyczki żyją we własnej przestrzeni nazw, więc nie może ona zastąpić polecenia wbudowanego.
- **Łatwo wykluczyć problemy.** Uruchom z `--disable-plugins`, aby mieć sesję bez wtyczek, a [Doctor](/features/doctor/) pokazuje wtyczkę, która nie wczytała się lub nie uruchomiła albo uruchamiała się powoli.

**Domyślnie wyłączone.** Włączysz je w **Ustawienia → Wtyczki**. Zobacz [przewodnik po wtyczkach](/docs/plugins/#installing).
