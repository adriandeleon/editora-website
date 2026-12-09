---
title: "Kodowanie plików"
summary: "Otwórz plik ponownie w kodowaniu, w którym naprawdę jest zapisany, albo zapisz go w innym: Shift_JIS, GBK, windows-1251 i każde inne kodowanie znane JDK. Wybór jest zapamiętywany dla każdego pliku."
description: "Otwórz plik ponownie w kodowaniu, w którym naprawdę jest zapisany, albo zapisz go w innym, od Shift_JIS po windows-1251. Wybór jest zapamiętywany dla każdego pliku."
alt: "Plik tekstowy w Shift_JIS otwarty jako ISO-8859-1, z kodowaniem w kolorze ostrzeżenia na pasku stanu i listą Otwórz ponownie z kodowaniem przefiltrowaną do Shift_JIS"
source: "a393e3a79d54"
---

---
---
Otwórz plik w kodowaniu, w którym naprawdę został zapisany, albo zapisz go w tym, którego oczekuje inne narzędzie, bez utraty choćby bajtu po drodze. Editora czyta UTF-8, chyba że znacznik kolejności bajtów lub [`.editorconfig`](/features/editorconfig/) mówi inaczej, a plik, który nie jest poprawnym UTF-8, i tak się otwiera z zachowaniem każdego bajtu, przy czym jego kodowanie jest wyświetlane na pasku stanu w kolorze ostrzeżenia, bo to tylko przypuszczenie.

Kliknij kodowanie na pasku stanu albo użyj palety:

- **Bufor: Otwórz ponownie z kodowaniem…** wczytuje plik ponownie w wybranym kodowaniu. Jeśli bajty są w nim niepoprawne, nic się nie zmienia, a pasek stanu wskazuje pierwsze miejsce, w którym odczyt się nie powiódł.
- **Bufor: Zapisz z kodowaniem…** zapisuje plik w innym kodowaniu od następnego zapisu. Tekst, którego to kodowanie nie może pomieścić, zostaje odrzucony ze wskazaniem znaku i jego wiersza, zamiast zostać zapisany jako znaki zapytania.
- **Każde kodowanie znane środowisku uruchomieniowemu**: najczęstsze są na początku, pogrupowane według pisma, od Shift_JIS i GBK po windows-1251, a lista jest taka sama w każdym systemie.
- **Zapamiętywane dla każdego pliku**: wybór przetrwa ponowne uruchomienie i zmianę nazwy oraz działa na [zdalnym hoście](/features/remote-sftp/), gdzie `.editorconfig` nie jest odczytywany.
- **Bezpiecznie**: przed ponownym otwarciem niezapisane zmiany wymagają potwierdzenia, a Historia lokalna zachowuje kopię.

Zobacz [przewodnik po kodowaniu plików](/docs/workspace/#file-encodings).
