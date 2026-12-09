// Spanish strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Control de versiones, blame, diferencias",
    gh: "Pull requests, issues, ejecuciones de CI",
    ripgrep: "Buscar en archivos, más rápido",
    languageServers: "{count} servidores de lenguaje",
    languageServersNote: "Autocompletado, diagnósticos",
    debugAdapters: "Adaptadores de depuración",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# y más",
    mmdc: "Diagramas Mermaid",
    diagrams: "Graphviz y PlantUML",
    typst: "Documentos Typst",
    builds: "Compilaciones, pruebas, tareas",
  },
  reasons: {
    versions: {
      title: "Tus versiones, tu configuración",
      body: "El git que ya configuraste, el servidor de lenguaje que fija tu proyecto, el wrapper de compilación que trae el repositorio. Sin una segunda copia que se quede desactualizada.",
    },
    inTheWay: {
      title: "Nada que no puedas usar te estorba",
      body: "Git, Mermaid, las herramientas de diagramas y Typst permanecen ocultos hasta que se detecta su herramienta, así que la interfaz solo muestra lo que funciona en tu máquina. Los servidores de lenguaje y los depuradores arrancan en cuanto están instalados, y un aviso ofrece los que faltan.",
    },
    smaller: {
      title: "Una aplicación más pequeña",
      body: "Sin herramientas incluidas que inflen la descarga o se queden anticuadas, y nada más en lo que confiar. Las herramientas son las que ya instalaste.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Como las herramientas viven fuera de la aplicación, Editora incluye una pantalla de diagnóstico que muestra exactamente lo que ha encontrado. Cada integración aparece con su versión y su ruta resuelta, avisos para lo que está a medio configurar (un <code>gh</code> sin sesión iniciada, un JDK demasiado antiguo para ejecutar un archivo) y una fila en rojo para lo que falta.",
    install:
      "Las herramientas que faltan y que Editora sabe descargar tienen ahí mismo un botón <strong>Instalar…</strong>, y toda la pantalla se vuelve a comprobar en vivo, sin reiniciar.",
    run: 'Ejecútalo desde la paleta: {command} &middot; <a href="/features/doctor">Más sobre Doctor</a>',
    alt: "La pantalla Doctor de Editora en su sección Herramientas de compilación: Maven, npm, Cargo, Go, Clojure CLI, Leiningen y jkit encontrados, y cinco más sin instalar",
  },
} satisfies Translation<"toolbelt">;
