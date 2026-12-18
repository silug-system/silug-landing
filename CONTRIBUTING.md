# Contributing

Use Node.js 22.18 or newer and the pnpm version declared in `package.json`.

```sh
pnpm install
```

Installation prepares Nuxt and installs the local Husky commit-message hook. Git, Node and pnpm must be available on your terminal's PATH. CI and production-only installs skip Husky setup. If hooks need reinstalling, run `pnpm prepare`.

## Commit messages

Use Conventional Commits:

```text
feat(form): add additional comments to reservation requests

Let visitors include details about their trailer and installation needs.
Keep their comments in the review summary when they edit the request.

Validation:
- Checked the French and English form flows.
- Ran the production SEO checks.
```

Use `fix` for corrections, `feat` for functionality, `perf` for performance, and `docs`, `test`, `refactor`, `build`, `ci`, `chore`, or `revert` when applicable. Scopes are optional. Subjects and body/footer lines have a 100-character limit. Separate the subject, body and footers with blank lines. The repository-local commit template gives the same guidance when opening a commit editor.

Husky runs Commitlint on each new commit. You can also check a proposed message with `pnpm exec commitlint --edit path/to/message.txt`.

## Validation

```sh
pnpm typecheck
pnpm build
pnpm test:seo
pnpm test:commits
```

`test:seo` starts temporary instances of the production build to inspect all fifteen localized pages, crawl endpoints, redirects, preview behavior and metadata. It needs a completed `pnpm build` first. `test:commits` verifies both accepted and rejected commit-message formats.

Regenerate responsive and sharing images after changing the source trailer photo with `pnpm assets:generate`.

[Documentation index](../docs/README.md)
