# Startup benchmark

Produces the two tables on `/compare` and the bar chart in "Built for speed" on
the home page. Both read their numbers from `src/pages/compare.astro` and
`src/components/SpeedChart.astro`; nothing is generated at build time, so a
re-run means editing those two files by hand.

## Running it

    # single file, 5 timed runs
    scripts/bench/measure-editors.sh -n 5 -m bench-710 -- /path/to/a-710-line.md

    # project folder, 3 timed runs
    MODE=project scripts/bench/measure-editors.sh -n 3 -m editora-src -- /path/to/clone

Add `ONLY=Editora` (or `ONLY="VS Code"`, `ONLY="IntelliJ IDEA"`) to time one
editor alone, for instance to re-run just the one whose figure moved.

`-m` is the substring the ready window's title must contain. It needs `swiftc`
(Xcode command-line tools) to build the watcher on first use, and a real
display, since it waits on actual windows.

## The machine the published figures came from

October 2026, all six figures on one box:

- 14-inch MacBook Pro (Mac17,2), Apple M5, 10 cores (4 performance, 6 efficiency)
- 16 GB unified memory; Apple 1 TB internal SSD (APPLE SSD AP1024Z)
- macOS 27.0 (build 26A428)
- AC power; windows painted to an AORUS FI32U at 5120x2880, the main display,
  with the built-in 3024x1964 Liquid Retina XDR also attached

Re-running on anything else produces numbers that are internally consistent and
not comparable with the published set. Record whatever you ran on.

## The metric

Launch of the binary → the window server reports an on-screen window, owned by
that editor, whose title names the file or project. It is deliberately not "any
window": IntelliJ shows a splash and then a welcome window titled `IntelliJ
IDEA` long before an editor exists.

It is also **not** the first frame showing the file's text. The window arrives
first. On an M5, Editora's own instrumentation (`scripts/measure-startup.sh` in
the Editora repo) put window-shown at 475 ms and first paint at 890 ms for the
same 710-line fixture. VS Code and IntelliJ have a gap of their own that cannot
be measured from outside, which is why all three are reported on the earlier
event and the pages say so.

## Things that will bite you

- **Poll resolution.** The July 2026 run used `osascript` per poll at ~1.6 s a
  call, so every figure was rounded up to the next poll — that is why Editora
  and VS Code came out 2 ms apart then. The watcher here polls every 5 ms.
  Numbers from before October 2026 are not comparable with numbers after.
- **Editora needs `--project` for the folder test.** `updateWindowTitle()` names
  the window `<file> — <project> — Editora`; with no active buffer and no
  registered project the title is just `Editora`, so a bare folder argument
  gives the watcher nothing to match. `MODE=project` adds `--project` and
  `--single-window`.
- **IntelliJ's trust dialog.** A folder it has not seen blocks on "Trust
  Project?" — four buttons, and the window has no title, so it looks like a
  hang. Add the path to
  `~/Library/Application Support/JetBrains/IntelliJIdea<ver>/options/trusted-paths.xml`
  first, and take it out again afterwards.
- **IntelliJ reads `.idea/.name`.** A repo with a stale one is titled after
  that, not after its folder, so `-m <folder-name>` will never match. Benchmark
  a clean clone.
- **Discard the warm-up.** It is not a formality. In the October 2026 project
  run VS Code's warm-up was 3.08 s against the 0.66 s it then settled to.
- **IntelliJ 2026.3's non-modal welcome screen.** With it on, the window stays
  titled `IntelliJ IDEA Home – What's New` and never names the file. Turn off
  the advanced setting `welcome.screen.non.modal.enabled` for the run, and turn
  it back on afterwards.

## Running it over SSH

Neither half works from a plain SSH session. The editors need the logged-in
user's graphics session: a JVM app started over SSH fails with "Unable to
detect graphics environment". The watcher needs Screen Recording permission to
read window titles: without it every title comes back empty, so nothing ever
matches, and Terminal.app does not have that permission by default.

What worked for the December 2026 re-run was to split the two:

- Start the harness inside the graphics session, from Terminal.app: write the
  command into a `.command` file and `open -a Terminal` it.
- Set `WAITWIN` to a small script of your own that takes the watcher's
  arguments (`NEEDLE TIMEOUT_MS [OWNER]`), hands them to a watcher running
  somewhere that can read titles (for example over a FIFO to a process started
  from the SSH session), and exits with its answer.

`WAITWIN` set to anything is used as given and never rebuilt from
`waitwin.swift`. Left unset, the harness builds and uses its own watcher, as
before.

## The file run and saved windows

Editora's file run passes `--single-window`. Without it Editora also restores
every project window saved in `projects.json`, so a machine with a project left
open would time two windows being built instead of one. VS Code's `-n` and
IntelliJ's single-file window restore nothing either, so this keeps the three
runs alike.
