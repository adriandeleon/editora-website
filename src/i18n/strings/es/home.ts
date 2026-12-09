// Spanish strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Logotipo de Editora",
    title: "La potencia de un IDE a la velocidad de un editor de texto",
    tagline:
      "Un editor controlado por teclado en el que cada acción es un comando, a un atajo o a una búsqueda difusa en la paleta de comandos. Elige tu mapa de teclado (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) o define el tuyo. Rápido y discreto: sin cuentas ni telemetría.",
    download: "Descargar",
    seeIt: "Ver el editor",
    free: 'Libre y de código abierto para macOS, Windows y Linux. <a href="#download">Otras plataformas y paquetes</a>',
    mediaCaption: "La paleta de comandos, animada. Cada acción se puede buscar y reasignar.",
  },
  badges: {
    license: "Licencia MIT",
    github: "Código abierto en GitHub",
    ci: "compilación",
    ciPassing: "compilación correcta",
    ciFailure: "compilación fallida",
    ciOther: "compilación: {status}",
  },
  seeIt: {
    heading: "Un vistazo al editor",
    lead: "El editor de verdad, no una maqueta: el código, el Mapa del proyecto, Git, el cliente HTTP y más. Haz clic en una imagen para verla a tamaño completo.",
  },
  why: {
    heading: "Por qué Editora",
    lead: "Un editor pensado para el teclado, para quien prefiere no soltar las teclas. Libre, de código abierto e igual en macOS, Windows y Linux.",
    pillars: {
      keyboard: {
        title: "El teclado primero",
        body: "Cada acción es un comando que puedes asignar a una tecla o encontrar con búsqueda difusa. Hay cinco mapas de teclado reasignables: Emacs, VS&nbsp;Code, Sublime, IntelliJ y CUA. Las macros, los múltiples cursores y el argumento prefijo vienen incluidos.",
      },
      ide: {
        title: "Un IDE completo, sin peso de más",
        body: "{count} servidores de lenguaje y depuración paso a paso (cada uno arranca en cuanto su herramienta está instalada), git y GitHub, ejecución y pruebas, todo en una aplicación que sigue respondiendo con archivos enormes. No necesita cuenta ni suscripción y no envía telemetría.",
      },
      previews: {
        title: "Vista previa de todo",
        body: "Markdown, Mermaid, tablas CSV, diagramas, PDF y más (más de 15 formatos en total) se muestran en vivo junto al código fuente, sin navegador externo.",
      },
    },
    modes: {
      heading: "Un editor, cuatro formas de usarlo",
      lead: "Editora se adapta a la tarea en lugar de obligarte a elegir herramienta. La misma aplicación pasa de una página en blanco para escribir a un IDE completo, y vuelta, sin reabrir nada.",
    },
    cta: {
      button: "Descargar Editora",
      text: 'Libre y de código abierto, para macOS, Windows y Linux. <a href="/compare">Mira cómo se compara</a>.',
    },
    tools: {
      heading: "Usa las herramientas que ya tienes",
      lead: "Editora no incluye su propia copia de tus herramientas. Llama a las CLI que ya tienes instaladas, así que usas tus versiones y tu configuración. Git, Mermaid, las herramientas de diagramas, Typst, los servidores de lenguaje y los depuradores no aparecen hasta que se encuentra su herramienta.",
    },
  },
  latest: {
    heading: "Últimas noticias",
    all: "Todas las noticias",
    beta: "Beta",
  },
  whatsNew: {
    heading: "Novedades",
    lead: 'Algunos de los cambios más recientes. Consulta <a href="/whats-new">todo lo publicado</a>.',
    separator: ": ",
    more: "Ver más &rarr;",
    items: {
      agent: {
        title: "El Agente de Editora",
        detail: "Un agente de programación integrado: lee el código a través del servidor de lenguaje, ejecuta y depura pruebas, pregunta antes de ejecutar nada y nunca envía tus secretos al modelo.",
      },
      "agent-panel": {
        title: "Un panel de Agente de IA de primera clase",
        detail: "Pasos como tarjetas, cambios del agente en el margen con Conservar y Deshacer, chats en sus propios árboles de trabajo y un diseño de agente que cede la ventana al chat.",
      },
      "spring-boot": {
        title: "Spring Boot",
        detail: "Proyectos y starters nuevos desde Initializr, configuraciones de ejecución y depuración, una ventana de herramientas de Spring Boot, ayuda con los archivos de configuración y los beans en el Mapa del proyecto.",
      },
      "live-collab": {
        title: "Live Collab (beta)",
        detail: "Edita un proyecto con otras personas, cada una en su propio Editora, con el servidor de lenguaje del anfitrión para todos. Sin cuenta y sin servidores nuestros.",
      },
      coverage: {
        title: "Cobertura de código",
        detail: "Los informes LCOV, Cobertura, JaCoCo o Go de tus herramientas en el margen, la barra de estado y el Mapa del proyecto, y Ejecutar pruebas con cobertura.",
      },
      "gitlab-rebase-plugins": {
        title: "GitLab, rebase y complementos",
        detail: "GitLab (alfa) a través de glab, rebase interactivo, notificaciones de GitHub y complementos (ahora en beta) que añaden lenguajes y decoran archivos.",
      },
    },
  },
  features: {
    heading: "Funciones",
    all: "Las {count} funciones &rarr;",
    lead: 'Algunos ejemplos destacados. La <a href="/features">página de funciones</a> las tiene todas, agrupadas según lo que estés haciendo.',
    areas: "Áreas de funciones",
  },
  languages: {
    heading: "Funciona con tu stack",
    lead: "Resaltado de sintaxis para decenas de lenguajes, y autocompletado, ir a la definición y diagnósticos de {count} servidores de lenguaje. Las vistas previas en vivo cubren los formatos que más lees.",
  },
  keymaps: {
    heading: "Tu mapa de teclado, tus teclas",
    lead: "Aprovecha la memoria muscular que ya tienes. Elige un mapa de teclado y todos los atajos lo siguen, o reasigna cualquier comando a lo que quieras.",
  },
  themes: {
    heading: "Hazlo tuyo",
    lead: "Incluye más de 25 temas de editor (y puedes añadir los tuyos). Prueba algunos aquí y todo el sitio cambia de color a juego.",
  },
  performance: {
    heading: "Hecho para la velocidad",
    lead: "Editora mantiene libre el hilo de la interfaz. El trabajo se hace de forma incremental, fuera de ese hilo y solo sobre lo visible.",
    stats: [
      {
        stat: "Fuera del hilo de la interfaz",
        body: "La tokenización, el análisis y la búsqueda se ejecutan en segundo plano, así que el editor nunca se bloquea mientras escribes.",
      },
      {
        stat: "Los archivos grandes siguen fluidos",
        body: "A partir de 200.000 líneas o 16 MB se desactivan el resaltado y el minimapa; a partir de 50 MB el archivo se abre en solo lectura con una carga limitada, para que un registro de varios GB no agote la memoria.",
      },
      {
        stat: "Todo incremental",
        body: "Al editar, solo se vuelve a tokenizar desde la línea cambiada; las capas superpuestas y el margen redibujan solo las líneas visibles, agrupadas en una pasada por fotograma.",
      },
      {
        stat: "Memoria acotada",
        body: "Un historial de deshacer limitado y cargas limitadas mantienen la memoria predecible, incluso con archivos enormes.",
      },
    ],
  },
  download: {
    heading: "Descargar",
    lead: "Cada versión incluye instaladores nativos para macOS, Windows y Linux, además de jars ejecutables para Windows y Linux (necesitan JDK&nbsp;25).",
    platforms: {
      macos: "Instalador DMG (x64 / arm64), o Homebrew en Apple Silicon",
      windows: "Instalador MSI (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), o apt en Debian y Ubuntu",
    },
    button: "Descargar",
    buttonFor: "Descargar para {os}",
    buttonForVersion: "Descargar para {os} ({version})",
    toggle: "Mostrar las descargas para todas las plataformas",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Todas las versiones",
    sub: "Instalador nativo (incluye un entorno de ejecución de Java, no hay que instalar nada más), o un jar ejecutable para <code>java -jar</code> con JDK&nbsp;25.",
    packages:
      'En un Mac con Apple Silicon también puedes instalarlo con Homebrew: <code>brew install --cask adriandeleon/tap/editora</code>. En Debian y Ubuntu, añade el repositorio apt de <a href="https://vitrina-project.dev">Vitrina</a> y ejecuta <code>sudo apt install editora</code>; en ambos casos Editora se mantiene actualizado solo.',
    installSteps:
      '<a href="{docs}">Pasos de instalación para cada paquete</a>: qué archivo elegir, el tarball y el AppImage, cómo añadir el repositorio apt y cómo comprobar que funciona.',
    signing:
      'La aplicación para macOS está firmada y notarizada por Apple, y los paquetes y jars de Linux (.deb, .rpm, AppImage, tar.gz, .jar) incluyen firmas OpenPGP. Cada archivo aparece en <code>checksums_sha256.txt</code> y tiene una atestación de procedencia de la compilación (<a href="{docs}">cómo comprobar una descarga</a>). El instalador de Windows no está firmado: si aparece SmartScreen, elige <em>Más información → Ejecutar de todas formas</em>.',
  },
  quickstart: {
    heading: "Compilar y ejecutar desde el código fuente",
    lead: "Requiere JDK&nbsp;25 o posterior. Incluye un wrapper de Maven, así que no hace falta tener Maven instalado.",
    terminal: "terminal",
    builtNote:
      "Desarrollado en abierto con la ayuda de herramientas de programación con IA. Cada cambio llega como un commit revisado y probado en GitHub.",
  },
} satisfies Translation<"home">;
