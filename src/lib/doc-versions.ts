// The docs are versioned, and each version serves the docs it actually shipped
// with — not the current text under an old URL. The app deep-links
// /docs/v-<appVersion>/… and /docs/v-<appVersion>/commands/<id>, so those URLs
// have to keep resolving after a release, and they have to describe the version
// the reader is running.
//
// How a release is archived (see README "Versioned docs"):
//
//   1. Before regenerating for the new release, snapshot the outgoing version:
//        V=0.9.10   # the version being archived
//        mkdir -p src/content/docs-archive/$V
//        cp src/content/docs/*.md src/content/docs-archive/$V/
//        cp src/lib/commands.ts src/lib/commands-archive/v${V//./-}.ts
//   2. Add an ARCHIVED entry below, importing that commands snapshot.
//
// The snapshot is a copy on purpose. Docs get corrected over time, and a
// correction should not silently rewrite what a shipped version claimed; an
// archived page is a record of that release.
import { version as currentVersion } from "./version";
import { appDocs } from "./app-docs";
import {
  commandGroups as currentCommandGroups,
  keymaps as currentKeymaps,
  type CmdGroup,
} from "./commands";
import {
  commandGroups as commandGroups_0_31_0,
  keymaps as keymaps_0_31_0,
} from "./commands-archive/v0-31-0";
import {
  commandGroups as commandGroups_0_30_1,
  keymaps as keymaps_0_30_1,
} from "./commands-archive/v0-30-1";
import {
  commandGroups as commandGroups_0_30_0,
  keymaps as keymaps_0_30_0,
} from "./commands-archive/v0-30-0";
import {
  commandGroups as commandGroups_0_29_0,
  keymaps as keymaps_0_29_0,
} from "./commands-archive/v0-29-0";
import {
  commandGroups as commandGroups_0_28_0,
  keymaps as keymaps_0_28_0,
} from "./commands-archive/v0-28-0";
import {
  commandGroups as commandGroups_0_27_0,
  keymaps as keymaps_0_27_0,
} from "./commands-archive/v0-27-0";
import {
  commandGroups as commandGroups_0_26_0,
  keymaps as keymaps_0_26_0,
} from "./commands-archive/v0-26-0";
import {
  commandGroups as commandGroups_0_25_0,
  keymaps as keymaps_0_25_0,
} from "./commands-archive/v0-25-0";
import {
  commandGroups as commandGroups_0_24_0,
  keymaps as keymaps_0_24_0,
} from "./commands-archive/v0-24-0";
import {
  commandGroups as commandGroups_0_23_0,
  keymaps as keymaps_0_23_0,
} from "./commands-archive/v0-23-0";
import {
  commandGroups as commandGroups_0_22_0,
  keymaps as keymaps_0_22_0,
} from "./commands-archive/v0-22-0";
import {
  commandGroups as commandGroups_0_21_0,
  keymaps as keymaps_0_21_0,
} from "./commands-archive/v0-21-0";
import {
  commandGroups as commandGroups_0_20_0,
  keymaps as keymaps_0_20_0,
} from "./commands-archive/v0-20-0";
import {
  commandGroups as commandGroups_0_19_0,
  keymaps as keymaps_0_19_0,
} from "./commands-archive/v0-19-0";
import {
  commandGroups as commandGroups_0_18_6,
  keymaps as keymaps_0_18_6,
} from "./commands-archive/v0-18-6";
import {
  commandGroups as commandGroups_0_18_5,
  keymaps as keymaps_0_18_5,
} from "./commands-archive/v0-18-5";
import {
  commandGroups as commandGroups_0_18_4,
  keymaps as keymaps_0_18_4,
} from "./commands-archive/v0-18-4";
import {
  commandGroups as commandGroups_0_18_3,
  keymaps as keymaps_0_18_3,
} from "./commands-archive/v0-18-3";
import {
  commandGroups as commandGroups_0_18_2,
  keymaps as keymaps_0_18_2,
} from "./commands-archive/v0-18-2";
import {
  commandGroups as commandGroups_0_18_1,
  keymaps as keymaps_0_18_1,
} from "./commands-archive/v0-18-1";
import {
  commandGroups as commandGroups_0_18_0,
  keymaps as keymaps_0_18_0,
} from "./commands-archive/v0-18-0";
import {
  commandGroups as commandGroups_0_17_0,
  keymaps as keymaps_0_17_0,
} from "./commands-archive/v0-17-0";
import {
  commandGroups as commandGroups_0_16_0,
  keymaps as keymaps_0_16_0,
} from "./commands-archive/v0-16-0";
import {
  commandGroups as commandGroups_0_15_0,
  keymaps as keymaps_0_15_0,
} from "./commands-archive/v0-15-0";
import {
  commandGroups as commandGroups_0_14_0,
  keymaps as keymaps_0_14_0,
} from "./commands-archive/v0-14-0";
import {
  commandGroups as commandGroups_0_13_1,
  keymaps as keymaps_0_13_1,
} from "./commands-archive/v0-13-1";
import {
  commandGroups as commandGroups_0_13_0,
  keymaps as keymaps_0_13_0,
} from "./commands-archive/v0-13-0";
import {
  commandGroups as commandGroups_0_12_3,
  keymaps as keymaps_0_12_3,
} from "./commands-archive/v0-12-3";
import {
  commandGroups as commandGroups_0_12_1,
  keymaps as keymaps_0_12_1,
} from "./commands-archive/v0-12-1";
import {
  commandGroups as commandGroups_0_12_0,
  keymaps as keymaps_0_12_0,
} from "./commands-archive/v0-12-0";
import {
  commandGroups as commandGroups_0_11_0,
  keymaps as keymaps_0_11_0,
} from "./commands-archive/v0-11-0";
import {
  commandGroups as commandGroups_0_10_0,
  keymaps as keymaps_0_10_0,
} from "./commands-archive/v0-10-0";
import {
  commandGroups as commandGroups_0_9_10,
  keymaps as keymaps_0_9_10,
} from "./commands-archive/v0-9-10";

export type Keymap = { id: string; name: string };

export type DocVersion = {
  /** "0.10.0" */
  version: string;
  /** "v-0.10.0" — the :version route param */
  slug: string;
  /** "/docs/v-0.10.0" */
  base: string;
  /** The version the site currently documents; /docs redirects here. */
  current: boolean;
  /**
   * Directory under src/content/docs-archive holding this version's Markdown,
   * which is also the id prefix in the `docsArchive` collection. Null for the
   * current version, whose pages live in the live `docs` collection.
   */
  archive: string | null;
  commandGroups: CmdGroup[];
  keymaps: Keymap[];
};

type Spec = Pick<DocVersion, "version" | "archive" | "commandGroups" | "keymaps">;

// Newest first. Add an entry here when a release is archived.
const ARCHIVED: Spec[] = [
  {
    version: "0.31.0",
    archive: "0.31.0",
    commandGroups: commandGroups_0_31_0,
    keymaps: keymaps_0_31_0,
  },
  {
    version: "0.30.1",
    archive: "0.30.1",
    commandGroups: commandGroups_0_30_1,
    keymaps: keymaps_0_30_1,
  },
  {
    version: "0.30.0",
    archive: "0.30.0",
    commandGroups: commandGroups_0_30_0,
    keymaps: keymaps_0_30_0,
  },
  {
    version: "0.29.0",
    archive: "0.29.0",
    commandGroups: commandGroups_0_29_0,
    keymaps: keymaps_0_29_0,
  },
  {
    version: "0.28.0",
    archive: "0.28.0",
    commandGroups: commandGroups_0_28_0,
    keymaps: keymaps_0_28_0,
  },
  {
    version: "0.27.0",
    archive: "0.27.0",
    commandGroups: commandGroups_0_27_0,
    keymaps: keymaps_0_27_0,
  },
  {
    version: "0.26.0",
    archive: "0.26.0",
    commandGroups: commandGroups_0_26_0,
    keymaps: keymaps_0_26_0,
  },
  {
    version: "0.25.0",
    archive: "0.25.0",
    commandGroups: commandGroups_0_25_0,
    keymaps: keymaps_0_25_0,
  },
  {
    version: "0.24.0",
    archive: "0.24.0",
    commandGroups: commandGroups_0_24_0,
    keymaps: keymaps_0_24_0,
  },
  {
    version: "0.23.0",
    archive: "0.23.0",
    commandGroups: commandGroups_0_23_0,
    keymaps: keymaps_0_23_0,
  },
  {
    version: "0.22.0",
    archive: "0.22.0",
    commandGroups: commandGroups_0_22_0,
    keymaps: keymaps_0_22_0,
  },
  {
    version: "0.21.0",
    archive: "0.21.0",
    commandGroups: commandGroups_0_21_0,
    keymaps: keymaps_0_21_0,
  },
  {
    version: "0.20.0",
    archive: "0.20.0",
    commandGroups: commandGroups_0_20_0,
    keymaps: keymaps_0_20_0,
  },
  {
    version: "0.19.0",
    archive: "0.19.0",
    commandGroups: commandGroups_0_19_0,
    keymaps: keymaps_0_19_0,
  },
  {
    version: "0.18.6",
    archive: "0.18.6",
    commandGroups: commandGroups_0_18_6,
    keymaps: keymaps_0_18_6,
  },
  {
    version: "0.18.5",
    archive: "0.18.5",
    commandGroups: commandGroups_0_18_5,
    keymaps: keymaps_0_18_5,
  },
  // The site was not refreshed while 0.18.4 was current, so its long-form docs
  // match 0.18.3. Its command snapshot is still generated from the v0.18.4 tag.
  {
    version: "0.18.4",
    archive: "0.18.4",
    commandGroups: commandGroups_0_18_4,
    keymaps: keymaps_0_18_4,
  },
  {
    version: "0.18.3",
    archive: "0.18.3",
    commandGroups: commandGroups_0_18_3,
    keymaps: keymaps_0_18_3,
  },
  {
    version: "0.18.2",
    archive: "0.18.2",
    commandGroups: commandGroups_0_18_2,
    keymaps: keymaps_0_18_2,
  },
  {
    version: "0.18.1",
    archive: "0.18.1",
    commandGroups: commandGroups_0_18_1,
    keymaps: keymaps_0_18_1,
  },
  {
    version: "0.18.0",
    archive: "0.18.0",
    commandGroups: commandGroups_0_18_0,
    keymaps: keymaps_0_18_0,
  },
  {
    version: "0.17.0",
    archive: "0.17.0",
    commandGroups: commandGroups_0_17_0,
    keymaps: keymaps_0_17_0,
  },
  {
    version: "0.16.0",
    archive: "0.16.0",
    commandGroups: commandGroups_0_16_0,
    keymaps: keymaps_0_16_0,
  },
  {
    version: "0.15.0",
    archive: "0.15.0",
    commandGroups: commandGroups_0_15_0,
    keymaps: keymaps_0_15_0,
  },
  {
    version: "0.14.0",
    archive: "0.14.0",
    commandGroups: commandGroups_0_14_0,
    keymaps: keymaps_0_14_0,
  },
  {
    version: "0.13.1",
    archive: "0.13.1",
    commandGroups: commandGroups_0_13_1,
    keymaps: keymaps_0_13_1,
  },
  {
    version: "0.13.0",
    archive: "0.13.0",
    commandGroups: commandGroups_0_13_0,
    keymaps: keymaps_0_13_0,
  },
  {
    version: "0.12.3",
    archive: "0.12.3",
    commandGroups: commandGroups_0_12_3,
    keymaps: keymaps_0_12_3,
  },
  // 0.12.2 shipped while the site still served the 0.12.1 docs — the website was
  // never updated in between — so this snapshot is exactly what /docs showed for
  // the whole time 0.12.2 was current, and it keeps that release's in-app deep
  // links resolving instead of 404ing. Same commands: 0.12.2 added none.
  {
    version: "0.12.2",
    archive: "0.12.2",
    commandGroups: commandGroups_0_12_1,
    keymaps: keymaps_0_12_1,
  },
  {
    version: "0.12.1",
    archive: "0.12.1",
    commandGroups: commandGroups_0_12_1,
    keymaps: keymaps_0_12_1,
  },
  {
    version: "0.12.0",
    archive: "0.12.0",
    commandGroups: commandGroups_0_12_0,
    keymaps: keymaps_0_12_0,
  },
  {
    version: "0.11.0",
    archive: "0.11.0",
    commandGroups: commandGroups_0_11_0,
    keymaps: keymaps_0_11_0,
  },
  {
    version: "0.10.0",
    archive: "0.10.0",
    commandGroups: commandGroups_0_10_0,
    keymaps: keymaps_0_10_0,
  },
  {
    version: "0.9.10",
    archive: "0.9.10",
    commandGroups: commandGroups_0_9_10,
    keymaps: keymaps_0_9_10,
  },
];

const decorate = (s: Spec): DocVersion => ({
  ...s,
  slug: `v-${s.version}`,
  base: `/docs/v-${s.version}`,
  current: s.archive === null,
});

export const currentDocVersion: DocVersion = decorate({
  version: currentVersion,
  archive: null,
  commandGroups: currentCommandGroups,
  keymaps: currentKeymaps,
});

// The copy bundled into the app holds only the version it ships with.
export const archivedDocVersions: DocVersion[] = appDocs ? [] : ARCHIVED.map(decorate);

/** Current first, then archived newest-first. */
export const docVersions: DocVersion[] = [currentDocVersion, ...archivedDocVersions];

export const docVersionBySlug: Map<string, DocVersion> = new Map(
  docVersions.map((v) => [v.slug, v]),
);
