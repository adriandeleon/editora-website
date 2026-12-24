// French strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Concentration",
    blurb:
      "Le texte, rien d’autre. Toutes les barres, la marge et la minimap sont masquées. Tout ce que vous avez activé continue de tourner derrière.",
    shows: ["Rien que votre fichier"],
  },
  expert: {
    name: "Expert",
    tag: "Concentration",
    blurb:
      "Le décor de la fenêtre disparaît, l’éditeur reste complet : numéros de ligne, minimap, barre d’état, surlignage de la ligne courante.",
    shows: ["Numéros de ligne", "Minimap", "Barre d’état"],
  },
  simple: {
    name: "Interface simple",
    tag: "Sobre",
    blurb:
      "Un éditeur de texte tout simple. Barre d’outils et onglets familiers, pas de marge, et la machinerie lourde entièrement désactivée.",
    shows: ["Barre d’outils + onglets", "Ni LSP, ni Git, ni débogage"],
  },
  full: {
    name: "IDE complet",
    how: "Disposition par défaut",
    tag: "Tout",
    blurb:
      "L’interface entière : Git et GitHub, outils de build et aperçus en direct prêts à l’emploi, plus {count} serveurs de langage et le débogage pas à pas dès que leurs outils sont installés.",
    shows: ["Fenêtres d’outils", "Marge + minimap", "Toutes les fonctionnalités"],
  },
  detail: "{name} : voir le mode en détail",
  note: "Zen et Expert ne font que <em>masquer</em> l’interface ; tout continue de tourner en dessous. L’interface simple est la seule qui désactive les fonctionnalités lourdes. Chacun est à une commande de la palette (Zen et Expert ont aussi un raccourci dans le jeu Emacs, indiqué ci-dessus), et Editora peut démarrer directement dans n’importe lequel (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
