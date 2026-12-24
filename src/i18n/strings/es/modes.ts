// Spanish strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Concentración",
    blurb:
      "Solo el texto. Todas las barras, el margen y el minimapa quedan ocultos. Lo que tengas activado sigue funcionando por detrás.",
    shows: ["Nada más que tu archivo"],
  },
  expert: {
    name: "Experto",
    tag: "Concentración",
    blurb:
      "Desaparece el marco de la ventana y el editor queda entero: números de línea, minimapa, barra de estado y resaltado de la línea actual.",
    shows: ["Números de línea", "Minimapa", "Barra de estado"],
  },
  simple: {
    name: "Interfaz simple",
    tag: "Sencillo",
    blurb:
      "Un editor de texto sencillo. Barra de herramientas y pestañas conocidas, sin margen y con la maquinaria pesada desactivada por completo.",
    shows: ["Barra de herramientas + pestañas", "Sin LSP, git ni depuración"],
  },
  full: {
    name: "IDE completo",
    how: "Diseño predeterminado",
    tag: "Todo",
    blurb:
      "La interfaz completa: git y GitHub, herramientas de compilación y vistas previas en vivo de serie, además de {count} servidores de lenguaje y depuración paso a paso en cuanto sus herramientas están instaladas.",
    shows: ["Ventanas de herramientas", "Margen + minimapa", "Todas las funciones disponibles"],
  },
  detail: "{name}: ver el modo en detalle",
  note: "Zen y Experto solo <em>ocultan</em> la interfaz; todo sigue funcionando por debajo. Interfaz simple es el que desactiva las funciones pesadas. Cada uno está a un comando de la paleta (Zen y Experto también tienen un atajo en el mapa de teclado Emacs, que se muestra arriba), y Editora puede arrancar directamente en cualquiera de ellos (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
