# Contributing

Thanks for your interest! Issues and pull requests are welcome.

## Workflow

1. Create a branch from `main` (`feat/…`, `fix/…`, `docs/…`).
2. Make your change and run `npm run lint`, `npm run format:check` and `npm run build`.
3. Open a pull request. CI runs the same checks.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/), for example
`feat: add project cards to the Build section` or `fix: correct nav anchor offset`.

## Code style

- TypeScript in strict mode; formatting is handled by Prettier and linting by ESLint.
- One component per file, named in `PascalCase.astro`.
- Homepage sections live in `src/components/sections/`, shared pieces in `src/components/ui/`.
- Use the `@/` import alias for anything under `src/`.
- Put personal data in `src/site.config.ts` or `src/content/`, never hard-coded in components.
