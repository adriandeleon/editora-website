// The startup chart in the home page's "Built for speed" section
// (src/components/SpeedChart.astro). The editor names, versions and timings
// come from src/lib/bench.ts.
export default {
  /**
   * Above the chart. {month}: when the benchmark was run, e.g. "October 2026"
   * (already in your language); {measured}: the Editora version measured;
   * {machine}: the machine, in English, from src/lib/bench.ts ("an M5 MacBook
   * Pro"). A translation may name the machine itself instead of using {machine}.
   */
  asOf: "Measured in {month} on Editora {measured}, on {machine}.",
  /** The same, when a newer Editora ({version}) has shipped since the benchmark was run. */
  asOfStale: "Measured in {month} on Editora {measured}, on {machine}; not yet re-run on {version}.",
  /** The caption's first sentence, in bold. */
  caption: "Time from launch to the editor's window for your file appearing.",
  /**
   * How the figures were taken (plain text). {firstPaint}: when Editora's first
   * frame showing the file was painted, e.g. "0.89s"; {window}: Editora's figure
   * in the chart, e.g. "0.52s".
   */
  methodology:
    "Median of five timed runs per editor (a discarded warm-up first), all on one 14-inch MacBook Pro (Mac17,2): Apple M5, 10 cores (4 performance, 6 efficiency), 16 GB of memory, Apple's 1 TB internal SSD, macOS 27.0 (build 26A428), on AC power, painting to a 5120×2880 external display. Each run opened the same 710-line Markdown file with no project or workspace loaded. Every editor was fully quit between runs and launched the same way. The clock stops when a window owned by that editor is titled with the file's name, not when a splash screen appears: IntelliJ puts up a splash and a welcome window well before its editor exists. That moment is when the window arrives, which comes before the file's text is painted — Editora's own instrumentation puts its first frame showing the file at {firstPaint} against the {window} here, and the other two have a gap of their own that we cannot measure from outside. These are relaunches on a warm page cache rather than a first boot, and none of them measure background work that continues afterwards.",
  /** After the methodology: a link to the /compare page. */
  more: '<a href="/compare">Full method and a project-folder comparison</a>.',
};
