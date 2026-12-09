---
title: "Odzyskiwanie po awarii"
summary: "Niezapisane zmiany, także w buforach bez nazwy, są przechowywane w trakcie pracy i proponowane do przywrócenia przy następnym uruchomieniu, jeśli Editora nie zamknęła się normalnie. Przywracanie nigdy nie zapisuje Twoich plików."
description: "Editora przechowuje kopię odzyskiwania niezapisanych zmian, także w buforach bez nazwy, i po awarii proponuje je z powrotem jako niezapisane karty."
alt: "Ustawienia → Obszar roboczy z włączoną opcją \"Przechowuj kopię odzyskiwania niezapisanych zmian\""
source: "5febfd908b4e"
---

---
---
Editora przechowuje kopię odzyskiwania każdego bufora z niezapisanymi zmianami, także buforów bez nazwy, w każdym oknie. Kopie leżą w folderze konfiguracji i są zapisywane w trakcie pracy.

Jeśli Editora nie zamknęła się normalnie (awaria, zabicie procesu, wylogowanie, utrata zasilania), przy następnym uruchomieniu proponuje przywrócenie zmian.

- Przywracanie otwiera tekst jako **niezapisane karty**. Nigdy nie zapisuje Twoich plików, więc to Ty decydujesz, co zapisać.
- Plik, który w międzyczasie zmienił się na dysku, jest oznaczony.
- Kopia jest usuwana, gdy zapiszesz, przywrócisz lub zamkniesz bufor.
- Jeśli refaktoryzacja przenosząca lub usuwająca pliki zostanie przerwana, przy następnym otwarciu projektu Editora proponuje przywrócenie plików.

Bufory powyżej około 16,8 miliona znaków nie są objęte ochroną. **Plik: Odzyskaj niezapisane zmiany…** pokazuje, co jest przechowywane.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Obszar roboczy** (**Przechowuj kopię odzyskiwania niezapisanych zmian**) lub poleceniem **Widok: Przełącz odzyskiwanie po awarii**. Zobacz [przewodnik po odzyskiwaniu po awarii](/docs/undo-history/#crash-recovery).
