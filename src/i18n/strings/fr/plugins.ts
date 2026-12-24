// French strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Registre d’extensions — Editora",
  description:
    "Parcourez les extensions d’Editora, qui enrichissent l’éditeur de commandes, de fenêtres d’outils et d’intégrations, et s’installent depuis le registre intégré.",
  heading: "Extensions",
  lead: "Editora est extensible. Les extensions ajoutent des commandes, des raccourcis clavier, des fenêtres d’outils, des éléments au menu de l’éditeur et des segments à la barre d’état. Elles sont écrites en Java ou déclarées dans un manifeste. Les {count} extensions ci-dessous sont publiées dans le registre officiel ; vous pouvez aussi en installer une depuis un <code>.zip</code> sur le disque.",
  installing: "Installation",
  steps: {
    enable:
      "Activez les extensions dans <strong>Paramètres → Extensions</strong> (désactivées par défaut, et en mode interface simple).",
    browse:
      "Cliquez sur <strong>Parcourir les extensions…</strong> (ou lancez {browse} depuis la palette) pour installer depuis le registre, ou sur <strong>Installer depuis un fichier…</strong> pour un <code>.zip</code> local.",
    review:
      "Lisez la boîte de dialogue <strong>Activer <em>nom</em> <em>version</em> ?</strong>, qui liste ce que l’extension pourra faire, puis choisissez <strong>Activer</strong>. Si vous annulez, rien n’est installé.",
    restart: "Redémarrez Editora pour charger les extensions nouvellement installées.",
  },
  trust:
    'Les extensions s’exécutent avec un accès complet et sans bac à sable : n’installez que celles en qui vous avez confiance. Consultez la <a href="{docs}">documentation des extensions</a> pour écrire la vôtre.',
  catalog: "Catalogue",
  viewSource: "Voir le code source →",
  registry: "Le registre complet se trouve à l’adresse {link}.",
} satisfies Translation<"plugins">;
