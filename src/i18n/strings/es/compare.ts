// Spanish strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Cómo se compara Editora — Editora",
  description:
    "Cómo se compara Editora con VS Code, IntelliJ IDEA y Emacs, incluidas las mediciones de arranque que hicimos nosotros mismos y el método que seguimos.",
  heading: "Cómo se compara Editora",
  lead: "Editora no pretende sustituir a todos los editores para todo el mundo. Esta página cuenta en qué se diferencia, en qué no y qué medimos.",

  startup: {
    heading: "El arranque, medido",
    intro:
      "Estas mediciones se tomaron en {month} con Editora&nbsp;{version}.{rerun} Ambas tablas son la mediana de varias ejecuciones cronometradas en la única máquina de abajo, cerrando del todo cada editor entre ejecuciones y lanzándolo siempre de la misma forma. El reloj arranca al lanzar el editor y se detiene cuando una ventana de ese editor lleva en el título el nombre del archivo o del proyecto.",
    rerun: "Aún no se han repetido con Editora&nbsp;{version}.",
    others:
      "Sublime Text y Zed también son editores rápidos; no formaron parte de esta prueba, así que estas cifras no dicen nada de ellos.",
    machine: {
      Model: "Modelo",
      Chip: "Chip",
      Memory: "Memoria",
      Storage: "Almacenamiento",
      OS: "Sistema operativo",
      Displays: "Pantallas",
      Power: "Alimentación",
    },
    oneMachine:
      "Lo importante es que sea una sola máquina: cada cifra de aquí se puede comparar con las demás cifras de aquí, y con nada más. Otro Mac, otra versión de macOS, un portátil con batería o uno conectado a una pantalla externa darán números distintos.",
    replaced:
      "Sustituyen a una serie tomada en julio de&nbsp;2026 con un sistema de medición mucho más tosco, y las dos series no son comparables.",
  },

  table: {
    editor: "Editor",
    median: "Mediana",
    range: "Rango",
    span: "{lo} a {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Abrir un solo archivo",
    note: "Cinco ejecuciones de cada uno, abriendo un archivo Markdown de 710 líneas sin ningún proyecto cargado. Editora le saca a VS Code {lead}&nbsp;ms y los dos rangos no se solapan, así que el orden es real; pero es un dieciseisavo de segundo, que nadie va a notar. Lo que esto no muestra es la llegada del texto del archivo: la instrumentación de Editora sitúa su ventana en {window}&nbsp;ms y su primer fotograma pintado en {paint}&nbsp;ms con este archivo de prueba, y VS Code e IntelliJ tienen su propio desfase, que no podemos ver desde fuera.",
  },

  project: {
    heading: "Abrir una carpeta de proyecto",
    note: "Tres ejecuciones de cada uno, abriendo un repositorio de código de 117&nbsp;MB con 3.680 archivos (un clon limpio del propio Editora). Toma la cifra de IntelliJ como la más aproximada de las seis: sus tres ejecuciones dieron {hi}, {median} y {lo}, una dispersión mucho mayor que la precisión de su mediana. Las ejecuciones de calentamiento descartadas lo ilustran aún mejor: la de {warmupEditor} fue de {warmup} frente a los {settled} en los que luego se estabilizó, así que una primera apertura en frío de un proyecto es una medición distinta de todas estas.",
  },

  method: {
    heading: "Cómo funciona la medición",
    watcher:
      "Se cierra cada editor, se deja que la máquina se estabilice y luego se lanza el binario de la aplicación con el archivo o la carpeta como argumento. Un observador consulta el servidor de ventanas cada 5&nbsp;ms hasta que ese editor tiene en pantalla una ventana cuyo título nombra el archivo o el proyecto, y ese es el momento que se registra. Antes de las ejecuciones cronometradas hay una de calentamiento que se descarta, así que todos los editores se miden con la caché de páginas caliente.",
    anyWindow:
      "Esperar a <em>cualquier</em> ventana sería más fácil, pero daría una respuesta equivocada. IntelliJ muestra una pantalla de presentación y luego una ventana de bienvenida titulada solo <code>IntelliJ IDEA</code> mucho antes de que exista su editor, y cronometrar cualquiera de las dos lo habría subestimado en segundos. Fijarse en el título de la ventana es la única definición que significa lo mismo para una aplicación Electron, un IDE de JetBrains y una aplicación JavaFX.",
    flags:
      "Cada editor necesita una opción para abrir solo lo que se prueba y no restaurar nada más: a Editora se le pasa <code>--no-session --new-instance</code>, y en la prueba del proyecto también <code>--project</code>, porque con una carpeta sin más el título se queda en <code>Editora</code> a secas, sin nombre de proyecto que buscar. VS Code recibe <code>-n --disable-workspace-trust</code>. IntelliJ no tiene una opción así, de modo que la carpeta del proyecto se añadió antes a sus rutas de confianza para que un diálogo de confianza no bloqueara la ejecución.",
    limits:
      "Que aparezca una ventana no es lo mismo que poder leer el archivo en ella, y esto mide lo primero. En Editora la diferencia ronda los {gap}&nbsp;ms; en los otros dos no se puede medir desde fuera, así que las cifras son una cota temprana para los tres y no una comparación exacta de cuándo puedes empezar a leer. Tampoco son un arranque en frío, una medida de cuándo termina la indexación ni una afirmación sobre tu hardware: son relanzamientos en una sola máquina, y los tres editores siguen trabajando en segundo plano después de que llegue su ventana.",
  },

  strengths: {
    heading: "Dónde destaca cada uno",
    rows: {
      keybindings: {
        what: "Atajos de teclado",
        editora:
          "Cinco mapas de teclado completos (Emacs, CUA, Sublime, VS Code, IntelliJ), todos los comandos reasignables y un modo Vim integrado (alfa) sobre cualquiera de ellos",
        others:
          "VS Code e IntelliJ pueden instalar cada uno el mapa de teclado del otro, o una emulación de Vim, como extensión o complemento; Emacs es un mundo aparte, con Evil para las teclas de Vim",
      },
      commands: {
        what: "Llegar a un comando",
        editora:
          "Todo es un comando registrado con un id, accesible con un atajo o con la búsqueda difusa de M-x. No hay acciones ocultas",
        others:
          "La idea viene del M-x de Emacs. La Command Palette de VS Code y el Find Action de IntelliJ siguen un espíritu parecido",
      },
      modes: {
        what: "Rango de interfaz",
        editora:
          "Cuatro modos en una sola aplicación, de Zen (solo texto) a un IDE completo, cada uno a un comando de la paleta (Zen y Experto también tienen atajo en el mapa de teclado Emacs)",
        others:
          "VS Code tiene un modo Zen, IntelliJ tiene los modos Zen y Sin distracciones, y Emacs se puede configurar hasta dejar solo el texto",
      },
      languages: {
        what: "Compatibilidad con lenguajes",
        editora: "{count} servidores de lenguaje, encontrados en tu PATH o instalados por Editora desde Ajustes",
        others:
          "El catálogo de extensiones de VS Code es mucho mayor. Las herramientas de Java y Kotlin de IntelliJ van más a fondo que nada de lo que hay aquí",
      },
      debugging: {
        what: "Depuración",
        editora:
          "Depuración paso a paso para Java, Python, JavaScript y TypeScript, Go, Rust, C y C++, C#, Ruby, PHP y más, mediante el Debug Adapter Protocol. Groovy, Kotlin y Clojure usan el depurador JVM propio de Editora, y la mayoría de los demás adaptadores se instalan desde Ajustes → Depuración",
        others:
          "VS Code depura la mayoría de los lenguajes mediante extensiones. IntelliJ IDEA depura Java y Kotlin de serie, y su edición de pago Ultimate y los complementos llegan más lejos. Emacs usa dap-mode o dape",
      },
      account: {
        what: "Cuenta y telemetría",
        editora: "Ninguna. Sin inicio de sesión, sin informes de uso, sin suscripción",
        others:
          "VS Code recopila telemetría por defecto (se puede desactivar). El núcleo de IntelliJ IDEA es gratuito, y las funciones de Ultimate requieren una suscripción de pago",
      },
      extensibility: {
        what: "Extensibilidad",
        editora: "Una API de complementos y un registro firmado, pequeño en comparación",
        others: "Decenas de miles de extensiones para VS Code y un mercado de complementos maduro para IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Cuándo Editora probablemente no es lo que buscas",
    extension:
      "Quieres una extensión concreta. El registro de complementos de Editora es pequeño, y es casi seguro que VS Code tiene lo que buscas.",
    refactoring:
      "Haces mucha refactorización en Java o Kotlin. El análisis estático y las herramientas de refactorización de IntelliJ van mucho más allá de lo que ofrece un servidor de lenguaje.",
    emacs:
      "Ya tienes una configuración de Emacs a tu medida. Editora toma prestado el modelo de edición, no la extensibilidad; nada de aquí sustituye a Elisp.",
  },

  fits: {
    heading: "Cuándo encaja",
    text: "No sueltas el teclado y quieres que cada acción sea un comando que puedas encontrar o reasignar. Quieres servidores de lenguaje, un depurador, git y vistas previas en vivo sin cuenta ni suscripción. Y quieres un editor que pueda ser una página en blanco para escribir y, diez segundos después, un IDE completo para el mismo proyecto.",
    links: '<a href="/#download">Descarga Editora</a> o <a href="{repo}">lee el código fuente</a>.',
  },
} satisfies Translation<"compare">;
