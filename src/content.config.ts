import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Documentation pages — Markdown, organized by category + order for the sidebar.
const docsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  category: z.string().default("Guide"),
  order: z.number().default(100),
  beta: z.boolean().default(false),
  // Earlier than beta: shows an "Alpha" pill where a beta page shows "Beta".
  alpha: z.boolean().default(false),
});

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: docsSchema,
});

// Frozen copies of the docs as a past release shipped them, one directory per
// version, so /docs/v-0.9.10/… keeps describing 0.9.10 rather than whatever the
// docs say today. Entry ids are "<version>/<slug>" (e.g. "0.9.10/lsp"); the
// version registry in src/lib/doc-versions.ts maps them onto routes.
const docsArchive = defineCollection({
  // The id must stay the literal "<version>/<slug>". The loader's default id
  // generation slugifies, which eats the dots in a version number ("0.9.10/lsp"
  // became "0910/lsp") and silently produced zero matching pages.
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/docs-archive",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: docsSchema,
});

// Short, release-style announcements.
const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    // A shorter title for the <title> tag when the visible one is too long
    // for search results; the page's heading keeps `title`.
    seoTitle: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date(),
    version: z.string().optional(),
    beta: z.boolean().default(false),
    alpha: z.boolean().default(false),
  }),
});

// One page per feature — drives both the home grid and /features/<slug>.
const features = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/features" }),
  schema: z.object({
    title: z.string(),
    group: z.string(),
    order: z.number().default(100),
    beta: z.boolean().default(false),
    alpha: z.boolean().default(false),
    summary: z.string(), // HTML — the card body on the home page
    // Plain text, at most 160 characters: the page's meta description.
    description: z.string().max(160).optional(),
    alt: z.string().optional(), // the hero screenshot's alt text
  }),
});

// Translations of the feature pages: src/content/features-i18n/<lang>/<slug>.md,
// id "<lang>/<slug>". The group and order stay the English page's
// (docs/i18n-design.md). `source` is the SHA-1 of the English file the
// translation was made from; `npm run check:i18n` reports translations whose
// English page has changed since.
const featuresI18n = defineCollection({
  loader: glob({
    pattern: "*/*.md",
    base: "./src/content/features-i18n",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // HTML, like the English summary
    // Plain text; aim for 160 characters, as the English pages do. Some
    // languages need a little more room, so the limit is looser here.
    description: z.string().max(220).optional(),
    alt: z.string().optional(),
    source: z.string(),
  }),
});

// Optional long-form docs for individual commands. A file named after a command
// id (e.g. `view.toggleReadOnly.md`) is rendered as the "Details" section on
// that command's page (/docs/commands/<id>). Commands without one still get a
// generated reference page. English-only for now; locales will be added later.
const commandDocs = defineCollection({
  // Keep the entry id exactly equal to the command id (e.g. view.toggleReadOnly),
  // dots and camelCase preserved, so it matches the ids in src/lib/commands.ts.
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/command-docs",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

export const collections = { docs, docsArchive, news, features, featuresI18n, commandDocs };
