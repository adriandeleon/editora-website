// French strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Carte du projet",
  heading: "Votre projet, sous forme de carte",
  lead: "Une arborescence de fichiers montre un dossier à la fois. La Carte du projet déploie tout le chemin sur un canevas, dans sa propre fenêtre, garde le code que vous lisez à côté et montre ses liens : qui l’appelle, ce qui a changé récemment et à qui il appartient.",
  heroCaption: "Les dossiers s’ouvrent en colonnes dans le sens du flux ; la Structure d’un fichier s’ouvre juste après lui.",
  viewFull: "Afficher en taille réelle",
  points: {
    canvas: {
      title: "Des colonnes sur un canevas",
      body: "Les dossiers s’ouvrent façon colonnes de Miller, dans le sens de flux que vous choisissez. Déplacez-vous, zoomez de 15 % à 225 %, et le chemin parcouru reste à l’écran.",
    },
    cards: {
      title: "Des cartes à côté de la carte",
      body: "Affichez un fichier, ou une seule méthode, dans une carte rattachée à sa ligne. Épinglez-la, cherchez dedans, parcourez les déclarations.",
    },
    callers: {
      title: "Les appelants en cartes",
      body: "Afficher les appelants en cartes ou Afficher les références en cartes ouvre chaque site d’appel autour de la déclaration, relié par des liens étiquetés.",
    },
    search: {
      title: "Chercher dans tout le projet",
      body: "Noms, fragments de chemin, # pour les fichiers et @ pour les déclarations, classés pendant la frappe, avec des filtres pour Git, les notes et plus encore.",
    },
    work: {
      title: "Là où le travail se fait",
      body: "Une carte de chaleur des modifications sur 90 jours, les responsables tirés des fichiers CODEOWNERS ou OWNERS, et une carte de vue d’ensemble du projet.",
    },
    trails: {
      title: "Ensembles de travail et parcours",
      body: "Enregistrez une vue pour y revenir, ou enregistrez une visite guidée du code que l’équipe peut versionner.",
    },
  },
  explore: "Découvrir la Carte du projet",
  docs: "Lire la documentation de la Carte",
} satisfies Translation<"map">;
