// Polish strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Mapa projektu",
  heading: "Twój projekt jako mapa",
  lead: "Drzewo plików pokazuje jeden folder naraz. Mapa projektu rozkłada całą ścieżkę na płótnie we własnym oknie, trzyma czytany kod obok i pokazuje, jak jest powiązany: kto go wywołuje, co ostatnio się zmieniło i kto jest jego właścicielem.",
  heroCaption: "Foldery otwierają się jako kolumny wzdłuż przepływu; za plikiem otwiera się jego Struktura.",
  viewFull: "Pokaż w pełnym rozmiarze",
  points: {
    canvas: {
      title: "Kolumny na płótnie",
      body: "Foldery otwierają się w stylu Millera wzdłuż wybranego przez ciebie kierunku. Przesuwaj, powiększaj od 15% do 225%, a ścieżka, którą przyszedłeś, zostaje na ekranie.",
    },
    cards: {
      title: "Karty obok mapy",
      body: "Podejrzyj plik albo tylko jedną metodę w karcie powiązanej z jej wierszem. Przypnij ją, przeszukaj, przechodź po deklaracjach.",
    },
    callers: {
      title: "Wywołujący jako karty",
      body: "Pokaż wywołujących jako karty lub Pokaż odwołania jako karty otwiera każde miejsce wywołania wokół deklaracji, połączone opisanymi krawędziami.",
    },
    search: {
      title: "Przeszukaj cały projekt",
      body: "Nazwy, fragmenty ścieżek, # dla plików i @ dla deklaracji, uszeregowane podczas pisania, z filtrami dla Gita, notatek i nie tylko.",
    },
    work: {
      title: "Gdzie toczy się praca",
      body: "Mapa cieplna ostatnich zmian z 90 dni, właściciele z plików CODEOWNERS lub OWNERS i karta z przeglądem projektu.",
    },
    trails: {
      title: "Zestawy robocze i szlaki",
      body: "Zapisz widok, aby do niego wrócić, albo nagraj oprowadzanie po kodzie, które zespół może zacommitować.",
    },
  },
  explore: "Poznaj Mapę projektu",
  docs: "Przeczytaj dokumentację Mapy",
} satisfies Translation<"map">;
