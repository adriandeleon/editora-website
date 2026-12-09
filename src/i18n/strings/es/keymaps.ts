// Spanish strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Resaltar un mapa de teclado",
  default: "(predeterminado)",
  action: "Acción",
  notBound: "sin asignar",
  actions: {
    palette: "Paleta de comandos",
    save: "Guardar",
    goToFile: "Ir a archivo",
    findInFile: "Buscar en el archivo",
    findInFiles: "Buscar en archivos",
    replace: "Reemplazar",
    toggleComment: "Alternar comentario",
    duplicateLine: "Duplicar línea",
    moveLineUp: "Mover línea arriba",
    undo: "Deshacer",
    goToDefinition: "Ir a la definición",
    goToLine: "Ir a la línea",
  },
  note: "Se muestran los atajos de Windows/Linux; en macOS casi siempre se cambia por <kbd>&#8984;</kbd>. Emacs es el mapa de teclado predeterminado y mantiene su propia notación: <kbd>C-</kbd> es Ctrl y <kbd>M-</kbd> es Alt (Opción en macOS). Todos los atajos se pueden editar en Ajustes, y una celda vacía solo significa que ese mapa de teclado deja la acción a la paleta.",
} satisfies Translation<"keymaps">;
