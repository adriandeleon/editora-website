---
title: "Autozamykanie i dopasowanie nawiasów"
summary: "Wpisanie <code>([{</code> lub cudzysłowu wstawia znak zamykający, można go nadpisać, otoczyć nim zaznaczenie, a Backspace usuwa pustą parę. Nawias przy kursorze jest podświetlany razem z parą."
description: "Nawiasy i cudzysłowy zamykają się podczas pisania, można je nadpisać, otoczyć nimi zaznaczenie i usunąć parą. Nawias przy kursorze pokazuje swoją parę."
alt: "Skrypt w Pythonie, którego ostatni wiersz ma automatycznie zamknięte nawiasy i cudzysłowy wokół kursora"
source: "db57c8bfcc00"
---

Nawiasy i cudzysłowy dbają o siebie same: znak zamykający pojawia się, gdy wpisujesz otwierający, i nigdy nie zostaje Ci zbędny ani brakujący.

- **Zamyka podczas pisania.** Wpisanie `(`, `[`, `{`, `"`, `'` lub `` ` `` dodaje znak zamykający i zostawia kursor między nimi.
- **Nadpisuje znak zamykający**, gdy stoi tuż przy kursorze, więc wpisanie go samemu niczego nie psuje.
- **Otacza zaznaczenie**, gdy wpiszesz znak otwierający przy zaznaczonym tekście.
- **Usuwa parą.** Backspace w pustej parze usuwa obie połówki.
- **Nie przeszkadza.** Nawias dostaje parę tylko tam, gdzie może stanąć znak zamykający, więc `(` wpisane przed `foo` daje `(foo`, a apostrof w `don't` zostaje nietknięty.
- **Zna napisy Pythona.** Cudzysłów po prefiksie takim jak `f` czy `rb` dostaje parę, a trzeci cudzysłów `"""` dodaje zamykający potrójny cudzysłów.
- **Pokazuje parę.** Gdy kursor stoi przy nawiasie, ten nawias i jego para są podświetlone.

Zobacz [przewodnik po nawiasach i cudzysłowach](/docs/editing/#brackets-and-quotes).
