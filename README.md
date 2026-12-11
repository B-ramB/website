# Personal website

Open-source portfolio website for a robotics engineer and developer: projects (**Build**),
articles and learnings (**Learn**), CV (**Share**) and contact. Built with
[Astro](https://astro.build) and TypeScript, and exported as a fully static site that can be
hosted on any webhost.

> **Status:** skeleton. The structure, tooling and placeholder sections are in place; the
> design and real content are still to come.

## Getting started

Requires Node.js 22.12 or newer (see `.nvmrc`).

```sh
npm install
npm run dev        # dev server at http://localhost:4321
```

| Command                | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Start the dev server (drafts are visible)       |
| `npm run build`        | Type-check and build the static site to `dist/` |
| `npm run preview`      | Serve the production build locally              |
| `npm run check`        | Type-check `.astro` and `.ts` files             |
| `npm run lint`         | Lint with ESLint                                |
| `npm run format`       | Format with Prettier                            |
| `npm run format:check` | Check formatting (used in CI)                   |

## Project structure

```text
src/
├── site.config.ts        # personal settings: name, URL, socials, navigation
├── content.config.ts     # content collection schemas
├── content/
│   ├── projects/         # Build: one Markdown/MDX file per project
│   └── articles/         # Learn: one Markdown/MDX file per article
├── components/
│   ├── layout/           # Navigation, Footer
│   ├── sections/         # homepage sections: Hero, Build, Learn, Share, Contact
│   └── ui/               # small reusable building blocks
├── layouts/              # page layouts
├── lib/                  # helpers (content queries, …)
├── pages/                # routes: /, /projects, /articles, 404
└── styles/global.css     # design tokens and base styles
docs/adr/                 # architecture decision records
```

## Using this as a template

The theme and the personal content are kept apart so the site can be forked:

1. Edit `src/site.config.ts` with your own name, URL and links.
2. Replace the files in `src/content/` with your own projects and articles.
3. Adjust the design tokens in `src/styles/global.css`.

Entries with `draft: true` in their frontmatter only show up in the dev server.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
