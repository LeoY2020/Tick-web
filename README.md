# Tick documentation site

The official documentation site for [Tick](https://github.com/LeoY2020/Tick), an MIT-licensed cross-platform todo app built around goals and an unlimited task tree.

This repository contains the static site source only. It is a Next.js 14 App Router project exported with `output: 'export'`; there is no server runtime, database, authentication or API route.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Install dependencies

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`. The development server reads content from `content/docs/*.md` and structured records from `data/*.json`.

## Production build and static export

```bash
npm run build
```

The build command runs three steps:

1. `scripts/site-validate.mjs` validates Markdown frontmatter, minimum word count and prohibited commercial copy.
2. `next build` compiles the site with `output: 'export'` and writes the static export to `out/`.
3. `scripts/site-check-output.mjs` prints the page list and checks internal links, footer compliance and per-page content length.

The static output is in `out/`. Serve it with any static file server; for a local check:

```bash
npx serve out
```

There are no deployment scripts, platform configuration files or CI deployment workflows in this repository.

## Project structure

```
app/          App Router pages, layout and global styles
components/   Shared UI and content components
content/      Markdown documentation with frontmatter
data/         Structured records: platforms, skins, AI tiers, changelog
lib/          Content loading, Markdown rendering, data validation
public/       Bundled OFL fonts and the application icon
scripts/      Build-time content and output checks
```

## Content

Prose lives in `content/docs/`. Every file requires `title`, `description`, `navLabel` and `order` frontmatter. Structured facts live in `data/` and are validated with Zod when the build imports them; a missing or invalid field fails the build rather than silently falling back.

The changelog is curated from real commits in the Tick repository. Entries without a release tag are marked `Unreleased` and show the commit hash and date instead of an invented version number.

## Fonts

Instrument Serif, Instrument Sans and IBM Plex Mono are bundled from their SIL Open Font License distributions in `public/fonts/`. No font is fetched at runtime.
