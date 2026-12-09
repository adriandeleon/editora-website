// French strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Editora face aux autres éditeurs — Editora",
  description:
    "Comment Editora se compare à VS Code, IntelliJ IDEA et Emacs, avec des mesures de démarrage que nous avons faites nous-mêmes et la méthode employée.",
  heading: "Editora face aux autres éditeurs",
  lead: "Editora ne cherche pas à remplacer tous les éditeurs pour tout le monde. Cette page explique en quoi il diffère, en quoi il ne diffère pas, et ce que nous avons mesuré.",

  startup: {
    heading: "Le démarrage, mesuré",
    intro:
      "Ces mesures ont été faites en {month} sur Editora&nbsp;{version}.{rerun} Les deux tableaux donnent la médiane de plusieurs exécutions chronométrées sur la machine ci-dessous, chaque éditeur étant entièrement quitté entre deux exécutions et lancé de la même façon. Le chronomètre démarre au lancement et s’arrête quand une fenêtre appartenant à cet éditeur porte le nom du fichier ou du projet dans son titre.",
    rerun: "Elles n’ont pas encore été refaites sur Editora&nbsp;{version}.",
    others:
      "Sublime Text et Zed sont aussi des éditeurs rapides ; ils ne faisaient pas partie de ce test, et ces chiffres ne disent donc rien d’eux.",
    machine: {
      Model: "Modèle",
      Chip: "Puce",
      Memory: "Mémoire",
      Storage: "Stockage",
      OS: "Système",
      Displays: "Écrans",
      Power: "Alimentation",
    },
    oneMachine:
      "Une seule machine, c’est tout l’intérêt : chaque chiffre ici est comparable à tous les autres chiffres ici, et à rien d’autre. Un autre Mac, une autre version de macOS, un portable sur batterie ou relié à un écran externe donneront tous des chiffres différents.",
    replaced:
      "Elles remplacent une série prise en juillet&nbsp;2026 avec un protocole bien plus grossier, et les deux séries ne sont pas comparables.",
  },

  table: {
    editor: "Éditeur",
    median: "Médiane",
    range: "Plage",
    span: "{lo} à {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Ouvrir un seul fichier",
    note: "Cinq exécutions chacun, en ouvrant un fichier Markdown de 710 lignes sans projet chargé. Editora devance VS Code de {lead}&nbsp;ms, et les deux plages ne se chevauchent pas : l’ordre est donc réel, mais il s’agit d’un seizième de seconde, que personne ne sentira. Ce que cela ne montre pas, c’est l’arrivée du texte du fichier : selon l’instrumentation d’Editora, sa fenêtre apparaît à {window}&nbsp;ms et sa première image est dessinée à {paint}&nbsp;ms sur ce fichier de test, et VS Code et IntelliJ ont leur propre écart, que nous ne pouvons pas voir de l’extérieur.",
  },

  project: {
    heading: "Ouvrir un dossier de projet",
    note: "Trois exécutions chacun, en ouvrant un dépôt de sources de 117&nbsp;Mo et 3 680 fichiers (un clone propre de celui d’Editora). Le chiffre d’IntelliJ est le plus approximatif des six : ses trois exécutions ont donné {hi}, {median} et {lo}, un écart bien plus large que la précision de sa médiane. Les exécutions de préchauffage écartées l’illustrent mieux encore : celle de {warmupEditor} a pris {warmup}, contre {settled} une fois les temps stabilisés. Une première ouverture à froid d’un projet est donc une tout autre mesure que celles-ci.",
  },

  method: {
    heading: "Comment la mesure fonctionne",
    watcher:
      "Chaque éditeur est quitté, la machine est laissée au repos, puis le binaire de l’application est lancé avec le fichier ou le dossier en argument. Un observateur interroge le serveur de fenêtres toutes les 5&nbsp;ms jusqu’à ce que cet éditeur possède une fenêtre à l’écran dont le titre nomme le fichier ou le projet, et c’est ce moment qui est enregistré. Une exécution de préchauffage écartée précède les exécutions chronométrées : chaque éditeur est donc mesuré avec un cache de pages chaud.",
    anyWindow:
      "Attendre <em>n’importe quelle</em> fenêtre serait plus simple, mais donnerait une mauvaise réponse. IntelliJ affiche un écran de démarrage puis une fenêtre d’accueil intitulée seulement <code>IntelliJ IDEA</code> bien avant que son éditeur existe, et chronométrer l’une ou l’autre l’aurait avantagé de plusieurs secondes. Se fier au titre de la fenêtre est la seule définition qui signifie la même chose pour une application Electron, un IDE JetBrains et une application JavaFX.",
    flags:
      "Chaque éditeur a besoin d’une option pour n’ouvrir que ce qui est testé et ne rien restaurer d’autre : Editora reçoit <code>--no-session --new-instance</code>, et pour le projet aussi <code>--project</code>, car avec un simple dossier en argument son titre reste <code>Editora</code>, sans nom de projet à reconnaître. VS Code reçoit <code>-n --disable-workspace-trust</code>. IntelliJ n’a pas d’option équivalente : le dossier du projet a donc été ajouté au préalable à ses chemins approuvés, pour qu’aucune boîte de dialogue de confiance ne bloque l’exécution.",
    limits:
      "L’apparition d’une fenêtre n’est pas la même chose que la lisibilité du fichier dans cette fenêtre, et c’est la première qui est mesurée ici. Pour Editora, la différence est d’environ {gap}&nbsp;ms ; pour les deux autres, elle n’est pas mesurable de l’extérieur. Ces chiffres sont donc une borne précoce pour les trois, et non une comparaison à l’identique du moment où l’on peut commencer à lire. Ce ne sont pas non plus un démarrage à froid, une mesure de la fin de l’indexation ou une promesse pour votre matériel : ce sont des relancements sur une seule machine, et les trois éditeurs continuent de travailler en arrière-plan une fois leur fenêtre affichée.",
  },

  strengths: {
    heading: "Les points forts de chacun",
    rows: {
      keybindings: {
        what: "Raccourcis clavier",
        editora:
          "Cinq jeux de raccourcis complets (Emacs, CUA, Sublime, VS Code, IntelliJ), chaque commande réaffectable, et un mode Vim intégré (alpha) par-dessus n’importe lequel",
        others:
          "VS Code et IntelliJ peuvent chacun installer le jeu de raccourcis de l’autre, ou une émulation Vim, sous forme d’extension ou de plugin ; Emacs est un monde à part, avec Evil pour les touches Vim",
      },
      commands: {
        what: "Atteindre une commande",
        editora:
          "Tout est une commande enregistrée avec un id, accessible par un raccourci ou par une recherche approximative M-x. Aucune action cachée",
        others:
          "Le M-x d’Emacs est à l’origine de l’idée. La palette de commandes de VS Code et le Find Action d’IntelliJ en sont proches dans l’esprit",
      },
      modes: {
        what: "Étendue de l’interface",
        editora:
          "Quatre modes dans une même application, du mode Zen (le texte seul) à l’IDE complet, chacun à une commande de la palette (Zen et Expert ont aussi un raccourci dans le jeu Emacs)",
        others:
          "VS Code a un mode Zen, IntelliJ des modes Zen et Distraction-free, et Emacs peut être configuré jusqu’au texte seul",
      },
      languages: {
        what: "Prise en charge des langages",
        editora: "{count} serveurs de langage, trouvés dans votre PATH ou installés par Editora depuis les Paramètres",
        others:
          "Le catalogue d’extensions de VS Code est bien plus vaste. L’outillage Java et Kotlin d’IntelliJ va plus loin que tout ce qui existe ici",
      },
      debugging: {
        what: "Débogage",
        editora:
          "Débogage pas à pas pour Java, Python, JavaScript et TypeScript, Go, Rust, C et C++, C#, Ruby, PHP et d’autres, via le Debug Adapter Protocol. Groovy, Kotlin et Clojure passent par le débogueur JVM d’Editora, et la plupart des autres adaptateurs s’installent depuis Paramètres → Débogage",
        others:
          "VS Code débogue la plupart des langages via des extensions. IntelliJ IDEA débogue Java et Kotlin nativement, et son édition payante Ultimate et ses plugins vont plus loin. Emacs utilise dap-mode ou dape",
      },
      account: {
        what: "Compte et télémétrie",
        editora: "Aucun. Pas de connexion, pas de remontée d’utilisation, pas d’abonnement",
        others:
          "VS Code collecte de la télémétrie par défaut (elle peut être désactivée). Le cœur d’IntelliJ IDEA est gratuit, et ses fonctionnalités Ultimate nécessitent un abonnement payant",
      },
      extensibility: {
        what: "Extensibilité",
        editora: "Une API d’extensions et un registre signé, modeste en comparaison",
        others: "Des dizaines de milliers d’extensions pour VS Code, un marché de plugins mature pour IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Quand Editora n’est probablement pas le bon choix",
    extension:
      "Vous voulez une extension précise. Le registre d’extensions d’Editora est modeste, et VS Code a très probablement ce que vous cherchez.",
    refactoring:
      "Vous faites beaucoup de refactorisation Java ou Kotlin. L’analyse statique et les outils de refactorisation d’IntelliJ vont bien au-delà de ce qu’expose un serveur de langage.",
    emacs:
      "Vous avez déjà une configuration Emacs aux petits oignons. Editora reprend le modèle d’édition, pas l’extensibilité ; rien ici ne remplace Elisp.",
  },

  fits: {
    heading: "Quand il convient",
    text: "Vous gardez les mains sur le clavier et voulez que chaque action soit une commande que vous pouvez retrouver ou réaffecter. Vous voulez des serveurs de langage, un débogueur, Git et des aperçus en direct, sans compte ni abonnement. Et vous voulez un éditeur qui puisse être une page blanche pour écrire, puis un IDE complet pour le même projet dix secondes plus tard.",
    links: '<a href="/#download">Télécharger Editora</a> ou <a href="{repo}">lire le code source</a>.',
  },
} satisfies Translation<"compare">;
