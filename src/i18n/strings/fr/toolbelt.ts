// French strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Gestion de versions, blame, diffs",
    gh: "Pull requests, issues, exécutions CI",
    ripgrep: "Rechercher dans les fichiers, en plus rapide",
    languageServers: "{count} serveurs de langage",
    languageServersNote: "Complétion, diagnostics",
    debugAdapters: "Adaptateurs de débogage",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# et d’autres",
    mmdc: "Diagrammes Mermaid",
    diagrams: "Graphviz et PlantUML",
    typst: "Documents Typst",
    builds: "Builds, tests, tâches",
  },
  reasons: {
    versions: {
      title: "Vos versions, votre configuration",
      body: "Le git que vous avez déjà configuré, le serveur de langage que votre projet fixe, le wrapper de build que fournit le dépôt. Pas de seconde copie qui se périme dans son coin.",
    },
    inTheWay: {
      title: "Rien d’inutilisable ne vous gêne",
      body: "Git, Mermaid, les outils de diagrammes et Typst restent masqués tant que leur outil n’est pas détecté : l’interface ne montre que ce qui fonctionne sur votre machine. Les serveurs de langage et les débogueurs démarrent dès qu’ils sont installés, et un bandeau propose ceux qui manquent.",
    },
    smaller: {
      title: "Une application plus légère",
      body: "Aucune chaîne d’outils embarquée qui alourdit le téléchargement ou se périme, et rien de plus à qui faire confiance. Les outils sont ceux que vous avez déjà installés.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Comme les outils vivent en dehors de l’application, Editora fournit un écran de diagnostic qui montre exactement ce qu’il a trouvé. Chaque intégration y figure avec sa version et son chemin résolu, des avertissements pour tout ce qui est à moitié configuré (un <code>gh</code> non connecté, un JDK trop ancien pour exécuter un fichier) et une ligne rouge pour ce qui manque.",
    install:
      "Les outils manquants qu’Editora sait récupérer ont un bouton <strong>Installer…</strong> juste là, et tout l’écran se revérifie en direct, sans redémarrage.",
    run: 'Lancez-le depuis la palette : {command} &middot; <a href="/features/doctor">En savoir plus sur Doctor</a>',
    alt: "L’écran Doctor d’Editora à sa section Outils de build : Maven, npm, Cargo, Go, Clojure CLI, Leiningen et jkit trouvés, cinq autres non installés",
  },
} satisfies Translation<"toolbelt">;
