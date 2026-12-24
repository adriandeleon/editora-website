// French strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Logo d’Editora",
    title: "La puissance d’un IDE, la vitesse d’un éditeur de texte",
    tagline:
      "Un éditeur piloté au clavier où chaque action est une commande, à une touche ou à une recherche approximative dans la palette de commandes près. Choisissez votre jeu de raccourcis (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) ou définissez le vôtre. Rapide et discret : pas de compte, pas de télémétrie.",
    download: "Télécharger",
    seeIt: "Voir l’éditeur",
    free: 'Libre et gratuit pour macOS, Windows et Linux. <a href="#download">Autres plateformes et paquets</a>',
    mediaCaption: "La palette de commandes, en animation. Chaque action se recherche et se réaffecte.",
  },
  badges: {
    license: "Licence MIT",
    github: "Open source sur GitHub",
    ci: "build",
    ciPassing: "build réussi",
    ciFailure: "build en échec",
    ciOther: "build {status}",
  },
  seeIt: {
    heading: "Un aperçu de l’éditeur",
    lead: "Le véritable éditeur, pas une maquette : le code, la Carte du projet, Git, le client HTTP et plus encore. Cliquez sur une image pour l’afficher en taille réelle.",
  },
  why: {
    heading: "Pourquoi Editora",
    lead: "Un éditeur pensé d’abord pour le clavier, pour ceux qui préfèrent garder les mains sur les touches. Libre, gratuit et identique sous macOS, Windows et Linux.",
    pillars: {
      keyboard: {
        title: "Le clavier d’abord",
        body: "Chaque action est une commande que vous pouvez lier à une touche ou retrouver par recherche approximative. Cinq jeux de raccourcis modifiables sont fournis : Emacs, VS&nbsp;Code, Sublime, IntelliJ et CUA. Macros, curseurs multiples et argument préfixe sont intégrés.",
      },
      ide: {
        title: "Un IDE complet, sans lourdeur",
        body: "{count} serveurs de langage et le débogage pas à pas (chacun démarre dès que son outil est installé), Git &amp; GitHub, exécution &amp; tests, le tout dans une seule application qui reste réactive sur des fichiers énormes. Elle ne demande ni compte ni abonnement et n’envoie aucune télémétrie.",
      },
      previews: {
        title: "Un aperçu de tout",
        body: "Markdown, Mermaid, grilles CSV, diagrammes, PDF et plus encore (plus de 15 formats en tout) s’affichent en direct à côté de la source, sans navigateur externe.",
      },
    },
    modes: {
      heading: "Un éditeur, quatre façons de l’utiliser",
      lead: "Editora s’adapte à la tâche au lieu de vous faire choisir un outil. La même application passe d’une page blanche pour écrire à un IDE complet, et inversement, sans rien rouvrir.",
    },
    cta: {
      button: "Télécharger Editora",
      text: 'Libre et gratuit, pour macOS, Windows et Linux. <a href="/compare">Voir la comparaison avec les autres éditeurs</a>.',
    },
    tools: {
      heading: "Utilise les outils que vous avez déjà",
      lead: "Editora n’embarque pas sa propre copie de votre chaîne d’outils. Il fait appel aux outils en ligne de commande déjà installés sur votre machine : vous gardez vos versions et votre configuration. Git, Mermaid, les outils de diagrammes, Typst, les serveurs de langage et les débogueurs restent invisibles tant que leur outil n’est pas trouvé.",
    },
  },
  latest: {
    heading: "Dernières actualités",
    all: "Toutes les actualités",
    beta: "Bêta",
  },
  whatsNew: {
    heading: "Nouveautés",
    lead: 'Quelques-unes des modifications les plus récentes. Voir <a href="/whats-new">tout ce qui a été livré</a>.',
    separator: " : ",
    more: "Voir plus &rarr;",
    items: {
      "ade-window": {
        title: "L’ADE (alpha)",
        detail:
          "Une seconde fenêtre construite autour des sessions d’agent : plusieurs à la fois, chacune dans son worktree Git, avec plan, diff, terminal et tests à côté de la transcription.",
      },
      "ade-control": {
        title: "Un travail d’agent que vous pouvez vérifier et annuler",
        detail:
          "Chaque tour indique si l’agent a vérifié ses modifications, un second agent peut les relire, et Rembobiner rétablit aussi les fichiers modifiés par une commande shell.",
      },
      "agents-refactor-debug": {
        title: "Les agents refactorisent et déboguent",
        detail:
          "Par le serveur MCP, les agents renomment, corrigent et formatent avec le serveur de langage, et exécutent un test en échec dans le débogueur.",
      },
      "activity": {
        title: "Activité",
        detail:
          "Un onglet montre ce que coûtent en processeur et en mémoire Editora et chaque programme qu’il a lancé, et permet de les arrêter ou de les redémarrer.",
      },
      "ru-zh-hi": {
        title: "Russe, chinois et hindi",
        detail:
          "L’interface existe désormais en onze langues. Les nouvelles traductions sont automatiques et attendent la relecture de locuteurs natifs.",
      },
      "java-memory": {
        title: "Des projets Java plus légers",
        detail:
          "Les projets Java partagent un seul index de bibliothèques : chaque projet ou worktree supplémentaire ajoute environ 18 Mo au lieu de 153 Mo.",
      },
    },
  },
  features: {
    heading: "Fonctionnalités",
    all: "Les {count} fonctionnalités &rarr;",
    lead: 'Quelques points forts. La <a href="/features">page des fonctionnalités</a> les présente toutes, regroupées selon ce que vous faites.',
    areas: "Domaines de fonctionnalités",
  },
  languages: {
    heading: "Compatible avec votre stack",
    lead: "La coloration syntaxique pour des dizaines de langages, et la complétion, l’accès à la définition et les diagnostics de {count} serveurs de langage. Les aperçus en direct couvrent les formats que vous lisez le plus.",
  },
  keymaps: {
    heading: "Votre jeu de raccourcis, vos touches",
    lead: "Gardez les réflexes que vous avez déjà. Choisissez un jeu de raccourcis et tous les raccourcis suivent, ou réaffectez n’importe quelle commande à la touche de votre choix.",
  },
  themes: {
    heading: "À votre goût",
    lead: "Plus de 25 thèmes d’éditeur fournis (et vous pouvez ajouter les vôtres). Essayez-en quelques-uns ici : tout le site change de couleurs en conséquence.",
  },
  performance: {
    heading: "Conçu pour la vitesse",
    lead: "Editora garde le thread de l’interface libre. Le travail se fait de façon incrémentale, hors du thread de l’interface, et seulement sur ce qui est visible.",
    stats: [
      {
        stat: "Hors du thread de l’interface",
        body: "L’analyse lexicale, l’analyse syntaxique et la recherche tournent en arrière-plan : l’éditeur ne se bloque jamais pendant que vous tapez.",
      },
      {
        stat: "Les gros fichiers restent fluides",
        body: "À partir de 200 000 lignes ou 16 Mo, la coloration et la minimap se désactivent ; au-delà de 50 Mo, le fichier s’ouvre en lecture seule avec un chargement plafonné, pour qu’un journal de plusieurs Go ne puisse pas épuiser la mémoire.",
      },
      {
        stat: "Tout est incrémental",
        body: "Une modification ne relance l’analyse qu’à partir de la ligne modifiée ; les surcouches et la marge ne redessinent que les lignes visibles, regroupées en un seul passage par image.",
      },
      {
        stat: "Mémoire maîtrisée",
        body: "Un historique d’annulation et des chargements plafonnés gardent la mémoire prévisible, même sur des fichiers énormes.",
      },
    ],
  },
  download: {
    heading: "Télécharger",
    lead: "Des installateurs natifs pour macOS, Windows et Linux accompagnent chaque version, ainsi que des jars exécutables pour Windows et Linux (ils nécessitent le JDK&nbsp;25).",
    platforms: {
      macos: "Installateur DMG (x64 / arm64), ou Homebrew sur Apple Silicon",
      windows: "Installateur MSI (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), ou apt sous Debian et Ubuntu",
    },
    button: "Télécharger",
    buttonFor: "Télécharger pour {os}",
    buttonForVersion: "Télécharger pour {os} ({version})",
    toggle: "Afficher les téléchargements pour toutes les plateformes",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Toutes les versions",
    sub: "Installateur natif (avec un environnement d’exécution Java intégré, rien d’autre à installer), ou jar exécutable pour <code>java -jar</code> sur le JDK&nbsp;25.",
    packages:
      'Sur un Mac Apple Silicon, vous pouvez aussi l’installer avec Homebrew : <code>brew install --cask adriandeleon/tap/editora</code>. Sous Debian et Ubuntu, ajoutez le dépôt apt <a href="https://vitrina-project.dev">Vitrina</a> et lancez <code>sudo apt install editora</code> ; dans les deux cas, Editora reste à jour sans effort.',
    installSteps:
      '<a href="{docs}">Les étapes d’installation pour chaque paquet</a> : quel fichier choisir, l’archive tar et l’AppImage, l’ajout du dépôt apt et la vérification du bon fonctionnement.',
    signing:
      'L’application macOS est signée et notarisée par Apple, et les paquets Linux et les jars (.deb, .rpm, AppImage, tar.gz, .jar) sont accompagnés de signatures OpenPGP. Chaque fichier figure dans <code>checksums_sha256.txt</code> et possède une attestation de provenance de build (<a href="{docs}">vérifier un téléchargement</a>). L’installateur Windows n’est pas signé : si SmartScreen apparaît, choisissez <em>Informations complémentaires → Exécuter quand même</em>.',
  },
  quickstart: {
    heading: "Compiler &amp; lancer depuis les sources",
    lead: "Nécessite le JDK&nbsp;25 ou plus récent. Un wrapper Maven est fourni : inutile d’installer Maven en local.",
    terminal: "terminal",
    builtNote:
      "Développé publiquement avec l’aide d’outils de programmation IA. Chaque modification arrive sous forme de commit relu et testé sur GitHub.",
  },
} satisfies Translation<"home">;
