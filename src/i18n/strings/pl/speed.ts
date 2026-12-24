// Polish strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Zmierzono na Editorze {measured} ({month}) na MacBooku Pro z M5.",
  asOfStale: "Zmierzono na Editorze {measured} ({month}) na MacBooku Pro z M5; jeszcze nie powtórzono na wersji {version}.",
  caption: "Czas od uruchomienia do pojawienia się okna edytora z twoim plikiem.",
  methodology:
    "Mediana pięciu mierzonych uruchomień na edytor (po odrzuconym uruchomieniu rozgrzewkowym), wszystkie na jednym 14-calowym MacBooku Pro (Mac17,2): Apple M5, 10 rdzeni (4 wydajnościowe, 6 energooszczędnych), 16 GB pamięci, wewnętrzny dysk SSD Apple 1 TB, macOS 27.0 (kompilacja 26A428), zasilanie sieciowe, obraz na zewnętrznym monitorze 5120×2880. Każde uruchomienie otwierało ten sam 710-wierszowy plik Markdown bez wczytanego projektu ani obszaru roboczego. Każdy edytor był całkowicie zamykany między uruchomieniami i uruchamiany w ten sam sposób. Zegar staje, gdy okno należące do danego edytora ma w tytule nazwę pliku, a nie gdy pojawia się ekran powitalny: IntelliJ wyświetla ekran powitalny i okno powitalne na długo przed tym, jak powstanie jego edytor. Ta chwila to pojawienie się okna, które następuje przed narysowaniem tekstu pliku — według pomiarów samej Editory jej pierwsza klatka z plikiem pojawia się po {firstPaint}, wobec {window} tutaj, a dwa pozostałe edytory mają własną taką lukę, której nie możemy zmierzyć z zewnątrz. To ponowne uruchomienia z rozgrzaną pamięcią podręczną stron, a nie pierwszy start, i żadne z nich nie mierzy pracy w tle, która trwa później.",
  more: '<a href="/compare">Pełna metoda i porównanie z folderem projektu</a>.',
} satisfies Translation<"speed">;
