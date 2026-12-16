// German strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Plug-in-Registry — Editora",
  description:
    "Durchsuchen Sie Editora-Plug-ins, die den Editor um Befehle, Werkzeugfenster und Integrationen erweitern und sich aus der eingebauten Registry installieren lassen.",
  heading: "Plug-ins",
  lead: "Editora ist erweiterbar. Plug-ins fügen Befehle, Tastenkürzel, Werkzeugfenster, Einträge im Editormenü und Segmente in der Statusleiste hinzu. Sie werden in Java geschrieben oder in einem Manifest deklariert. Die {count} Plug-ins unten stehen in der offiziellen Registry; Sie können eines auch aus einer <code>.zip</code>-Datei auf der Festplatte installieren.",
  installing: "Installation",
  steps: {
    enable:
      "Aktivieren Sie Plug-ins unter <strong>Einstellungen → Plug-ins</strong> (standardmäßig aus, und im einfachen UI-Modus ebenfalls aus).",
    browse:
      "Klicken Sie auf <strong>Plug-ins durchsuchen…</strong> (oder führen Sie {browse} aus der Palette aus), um aus der Registry zu installieren, oder auf <strong>Aus Datei installieren…</strong> für eine lokale <code>.zip</code>-Datei.",
    review:
      "Lesen Sie den Dialog <strong><em>Name</em> <em>Version</em> aktivieren?</strong>, der auflistet, was das Plug-in tun darf, und wählen Sie <strong>Aktivieren</strong>. Wenn Sie abbrechen, wird nichts installiert.",
    restart: "Starten Sie Editora neu, um neu installierte Plug-ins zu laden.",
  },
  trust:
    'Plug-ins laufen mit vollem Zugriff und ohne Sandbox, installieren Sie also nur solche, denen Sie vertrauen. In der <a href="{docs}">Plug-in-Dokumentation</a> erfahren Sie, wie Sie eigene schreiben.',
  catalog: "Katalog",
  viewSource: "Quelltext ansehen →",
  registry: "Die vollständige Registry finden Sie unter {link}.",
} satisfies Translation<"plugins">;
