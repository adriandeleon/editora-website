// Editora's three profiles, the story the home page tells: one app that is a
// power-user text editor, a full IDE, and an ADE (agentic development
// environment) for running coding agents. This file holds what does not
// translate (ids, anchors, launch commands, pictures); the words are in
// src/i18n/strings/<lang>/profiles.ts. The hero's switcher, the profile cards
// and the home page's three chapters all read from both.
//
// The ADE is a second window kind (Editora's docs/decisions/0023); the editor
// and the IDE are the same window, with Simple UI, Zen and Expert stripping it
// down. Keep `alpha` honest: until a release ships the ADE, it says so.

export type ProfileId = "editor" | "ide" | "ade";

export type Profile = {
  id: ProfileId;
  /** The home-page chapter that tells the rest (also its strings' key). */
  anchor: ProfileId;
  /** How to open it. */
  launch: string;
  /** Shows the "Alpha" pill beside its name. */
  alpha: boolean;
  /** Its picture in the hero's switcher, with a dark twin; null for the animated palette. */
  shot: { src: string; dark: string; width: number; height: number } | null;
};

export const profiles: Profile[] = [
  { id: "editor", anchor: "editor", launch: "editora --simple", alpha: false, shot: null },
  {
    id: "ide",
    anchor: "ide",
    launch: "editora",
    alpha: false,
    shot: {
      src: "/screenshots/hero/editor.webp",
      dark: "/screenshots/hero/editor.dark.webp",
      width: 2720,
      height: 1700,
    },
  },
  {
    id: "ade",
    anchor: "ade",
    launch: "editora --ade",
    alpha: true,
    shot: {
      src: "/screenshots/ade/ade-window.webp",
      dark: "/screenshots/ade/ade-window.dark.webp",
      width: 2880,
      height: 1720,
    },
  },
];

/** Where the ADE's user guide lives until a release brings it to the site's docs. */
export const adeGuide = "https://github.com/adriandeleon/Editora/blob/master/user-docs/guide/ade.md";
