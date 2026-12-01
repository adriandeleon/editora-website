// Hand-written highlights of the current release for the home page's
// "What's new" block. Update it with each release, from that release's news
// post; scripts/GenRoadmap.java no longer writes this file.

export type NewsItem = { title: string; detail: string };

export const whatsNew: NewsItem[] = [
  { title: "Vim mode (alpha)", detail: "Vim's modes, operators, text objects, registers, macros and : command line over any keymap, with your vimrc, surround, sneak and several carets." },
  { title: "Code review in the editor", detail: "Comment on lines and suggest changes in your own files, answer GitHub pull request line comments, mark files viewed, and read a change in the right order." },
  { title: "Agents you can check", detail: "Set up Claude Code once with editora mcp. Agents propose edits as diffs and ask before running commands, and Revert Turn takes back what they changed." },
  { title: "More from language servers", detail: "Inline suggestions, a colour picker, paired tags renamed by the server, inlay hints you can write into the code, and one server for several roots." },
  { title: "Inline breakpoints and a better Debug console", detail: "Stop at the caret's place on a line, open objects in the console, condition exception filters, and attach to remote Delve." },
  { title: "Dutch and Polish", detail: "The whole interface in Nederlands and Polski, and a keymap picker on first launch." },
];
