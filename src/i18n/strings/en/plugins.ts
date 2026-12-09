// The Plugins page (src/views/Plugins.astro).
export default {
  title: "Plugin registry — Editora",
  description:
    "Browse Editora plugins, which extend the editor with commands, tool windows, and integrations and install from the built-in registry.",
  heading: "Plugins",
  /** {count}: the number of plugins in the registry. */
  lead: "Editora is extensible. Plugins add commands, keybindings, tool windows, editor-menu items, and status-bar segments. They are written in Java or declared in a manifest. The {count} plugins below ship in the official registry; you can also install one from a <code>.zip</code> on disk.",
  installing: "Installing",
  steps: {
    enable:
      "Enable plugins in <strong>Settings → Plugins</strong> (off by default, and off in Simple UI mode).",
    /** {browse}: the Plugins: Browse Plugins command's title, in bold. */
    browse:
      "Click <strong>Browse plugins…</strong> (or run {browse} from the palette) to install from the registry, or <strong>Install from file…</strong> for a local <code>.zip</code>.",
    review:
      "Read the <strong>Enable <em>name</em> <em>version</em>?</strong> dialog, which lists what the plugin will be able to do, and choose <strong>Enable</strong>. If you cancel, nothing is installed.",
    restart: "Restart Editora to load newly installed plugins.",
  },
  /** {docs}: the URL of the plugins guide. */
  trust:
    'Plugins run with full access and are not sandboxed, so only install ones you trust. See the <a href="{docs}">plugins documentation</a> to write your own.',
  catalog: "Catalog",
  viewSource: "View source →",
  /** {link}: the registry repository's linked URL. */
  registry: "The full registry lives at {link}.",
};
