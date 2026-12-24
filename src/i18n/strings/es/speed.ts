// Spanish strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Medido en {month} con Editora {measured}, en un MacBook Pro M5.",
  asOfStale: "Medido en {month} con Editora {measured}, en un MacBook Pro M5; aún no se ha repetido con {version}.",
  caption: "Tiempo desde el lanzamiento hasta que aparece la ventana del editor con tu archivo.",
  methodology:
    "Mediana de cinco ejecuciones cronometradas por editor (precedidas por una de calentamiento que se descarta), todas en un mismo MacBook Pro de 14 pulgadas (Mac17,2): Apple M5, 10 núcleos (4 de rendimiento y 6 de eficiencia), 16 GB de memoria, el SSD interno de 1 TB de Apple, macOS 27.0 (compilación 26A428), conectado a la corriente y pintando en una pantalla externa de 5120×2880. Cada ejecución abrió el mismo archivo Markdown de 710 líneas sin ningún proyecto ni espacio de trabajo cargado. Cada editor se cerró del todo entre ejecuciones y se lanzó siempre de la misma forma. El reloj se detiene cuando una ventana de ese editor lleva el nombre del archivo en el título, no cuando aparece una pantalla de presentación: IntelliJ muestra una pantalla de presentación y una ventana de bienvenida mucho antes de que exista su editor. Ese momento es cuando llega la ventana, que es antes de que se pinte el texto del archivo: la instrumentación de Editora sitúa su primer fotograma con el archivo en {firstPaint} frente a los {window} de aquí, y los otros dos tienen su propio desfase, que no podemos medir desde fuera. Son relanzamientos con la caché de páginas caliente, no un primer arranque, y ninguno mide el trabajo en segundo plano que continúa después.",
  more: '<a href="/compare">El método completo y una comparación abriendo una carpeta de proyecto</a>.',
} satisfies Translation<"speed">;
