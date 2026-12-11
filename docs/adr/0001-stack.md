# ADR 0001: Astro + TypeScript, static output, content in the repo

- **Status:** proposed
- **Date:** 2026-12-08

## Context

The site is a content-heavy portfolio (projects, articles, CV) that should be open source and
reusable, with a personal instance on my own webhosting. The hosting choice is still open, so
the build should not depend on a Node server.

## Decision

- **Framework:** [Astro](https://astro.build) with TypeScript in strict mode. It ships zero
  JavaScript by default and allows interactive islands (React, Svelte, …) where needed later,
  e.g. for 3D or simulation embeds.
- **Rendering:** fully static output (`dist/`), deployable via rsync/SFTP to any host.
- **Content:** Markdown/MDX files in `src/content/`, validated by schemas in
  `src/content.config.ts`. Personal settings live in `src/site.config.ts`.
- **Tooling:** ESLint, Prettier, `astro check`, GitHub Actions CI.

## Consequences

- No database or CMS to run; content changes go through Git.
- A headless CMS or Notion could be added later as an Astro content loader without changing
  the pages.
