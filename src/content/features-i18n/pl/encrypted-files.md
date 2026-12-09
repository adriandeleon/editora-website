---
title: "Zaszyfrowane pliki"
summary: "Otwieraj, edytuj i zapisuj zaszyfrowane GnuPG pliki <code>.gpg</code>, <code>.pgp</code> i <code>.asc</code> jako tekst, który zawierają, przy użyciu własnego <code>gpg</code> i pęku kluczy. Tekst jawny nigdy nie trafia na dysk."
description: "Edytuj zaszyfrowane GnuPG pliki .gpg, .pgp i .asc jako tekst jawny, przy użyciu własnego gpg i pęku kluczy. Tekst jawny nigdy nie trafia na dysk."
alt: "Szyfrowanie README.md: wybór odbiorców z dwiema wybranymi osobami, menu Format i przycisk Zaszyfruj dla osób: 2"
source: "98d217b4901c"
---

---
---
Otwierasz `notes.md.gpg` i edytujesz plik Markdown, z podświetlaniem składni i podglądem Markdown. Zapis szyfruje go ponownie, dla tych samych osób i w tym samym formacie, zanim cokolwiek trafi na dysk; zapis, którego nie da się zaszyfrować, niczego nie zapisuje i podaje przyczynę. Editora używa `gpg`, które już masz, z Twoim pękiem kluczy, ustawieniami zaufania, kartami inteligentnymi i pamięcią podręczną haseł, i nigdy nie prosi o eksport klucza.

- **Zaszyfruj plik…** zapisuje zaszyfrowaną wersję aktywnego pliku obok oryginału (`notes.md` → `notes.md.gpg` albo `.asc` dla ASCII armor), a Zapisz jako z nazwą `.gpg` lub `.asc` robi to samo. Jawny oryginał zostaje, dopóki nie wybierzesz **Przenieś oryginał do kosza** lub **Zachowaj**.
- **Wybór odbiorców** określa, kto może otworzyć plik: klucze publiczne osób z Twojego pęku kluczy, domyślnie łącznie z Twoim, albo hasło. Klucz, którego nie zweryfikowano, pokazuje swój odcisk palca, a plik `.gpg-id` w folderze, w takiej postaci, w jakiej zapisuje go menedżer haseł `pass`, ustala domyślnych odbiorców.
- Karta ma kłódkę, a pasek stanu podaje, dla kogo plik jest zaszyfrowany. **Zablokuj plik** usuwa tekst z pamięci, dopóki go ponownie nie odszyfrujesz, a karty przywrócone przy starcie pozostają zablokowane, dopóki nie naciśniesz Enter, więc start nigdy nie pyta o serię haseł.
- **Zaszyfruj zaznaczenie…** i **Odszyfruj blok przy kursorze** obsługują wiadomość w ASCII armor wewnątrz zwykłego tekstu, a **Podpisz tekst jawnie**, **Podpisz plik (oddzielony)** i **Zweryfikuj podpis** podpisują i sprawdzają tekst i pliki.

Gdy zaszyfrowany plik jest otwarty, Editora trzyma jego tekst z dala od odzyskiwania po awarii, Historii lokalnej, notatek osobistych, pasków zmian i blame Git, podglądu HTML na żywo, agentów i akcji AI oraz serwerów języka, chyba że na to pozwolisz. Eksport, drukowanie i narzędzia zewnętrzne najpierw pytają. Pliki w [zdalnym projekcie](/features/remote-sftp/) są odszyfrowywane na Twoim komputerze, tam, gdzie są Twoje klucze.

Zobacz [przewodnik po zaszyfrowanych plikach](/docs/encrypted-files/).
