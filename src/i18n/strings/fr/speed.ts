// French strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Mesuré en {month} sur Editora {measured}, avec un MacBook Pro M5.",
  asOfStale: "Mesuré en {month} sur Editora {measured}, avec un MacBook Pro M5 ; pas encore refait sur Editora {version}.",
  caption: "Temps entre le lancement et l’apparition de la fenêtre de l’éditeur pour votre fichier.",
  methodology:
    "Médiane de cinq exécutions chronométrées par éditeur (après une exécution de préchauffage écartée), toutes sur un même MacBook Pro 14 pouces (Mac17,2) : Apple M5, 10 cœurs (4 de performance, 6 d’efficacité), 16 Go de mémoire, le SSD interne Apple de 1 To, macOS 27.0 (build 26A428), sur secteur, affichant sur un écran externe 5120×2880. Chaque exécution ouvrait le même fichier Markdown de 710 lignes, sans projet ni espace de travail chargé. Chaque éditeur était entièrement quitté entre deux exécutions et lancé de la même façon. Le chronomètre s’arrête quand une fenêtre appartenant à cet éditeur porte le nom du fichier dans son titre, et non à l’apparition d’un écran de démarrage : IntelliJ affiche un écran de démarrage et une fenêtre d’accueil bien avant que son éditeur existe. Ce moment est celui où la fenêtre arrive, avant que le texte du fichier soit dessiné : selon l’instrumentation d’Editora, sa première image affichant le fichier arrive à {firstPaint}, contre {window} ici, et les deux autres ont leur propre écart, que nous ne pouvons pas mesurer de l’extérieur. Il s’agit de relancements avec un cache de pages chaud plutôt que d’un premier démarrage, et aucun ne mesure le travail qui se poursuit ensuite en arrière-plan.",
  more: '<a href="/compare">La méthode complète et une comparaison sur un dossier de projet</a>.',
} satisfies Translation<"speed">;
