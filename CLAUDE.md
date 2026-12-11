# Camino

Mobile-first PWA that matches people with therapists. **Demo project: all therapist data is fictional.**

See also `AGENTS.md` (Next.js version notes; read `node_modules/next/dist/docs/` before using Next APIs).

## Stack

- Next.js (App Router), React, TypeScript (`strict`), Tailwind CSS
- ESLint (flat config), Vitest + Testing Library (unit), Playwright (e2e + screenshots)
- GitHub Actions for CI; npm as package manager

## Folder structure

```
src/app/           routes, layouts, manifest.ts (App Router); tests colocated
src/components/    shared UI components
src/lib/           non-UI helpers
src/data/          fictional demo data (always labelled as demo)
public/            static assets, PWA icons
e2e/               Playwright specs (*.spec.ts); baselines in e2e/__screenshots__/
.github/workflows/ ci.yml, update-screenshots.yml
```

Create `src/components`, `src/lib`, `src/data` when first needed.

## Naming conventions

- Files and folders: `kebab-case`; React components: `PascalCase` exports (`therapist-card.tsx` -> `TherapistCard`)
- Unit tests colocated: `name.test.ts(x)`; e2e specs in `e2e/`: `name.spec.ts`; screenshot specs: `name.visual.spec.ts` with `@visual` in the test title
- Import from `src` with the `@/` alias

## Commands

| Command                       | Purpose                                               |
| ----------------------------- | ----------------------------------------------------- |
| `npm run dev`                 | Dev server                                            |
| `npm run build` / `npm start` | Production build / serve                              |
| `npm run lint`                | ESLint                                                |
| `npm run typecheck`           | `tsc --noEmit`                                        |
| `npm test`                    | Vitest unit tests                                     |
| `npm run e2e`                 | Playwright e2e (screenshot tests are skipped locally) |

## Screenshot tests

- Screenshot tests run **only in CI (Linux)**; locally they are skipped (they require `CI` to be set).
- **Never generate screenshot baselines on macOS.** Rendering differs from Linux and CI will fail.
- To create or update baselines, either:
  - add the `update-screenshots` label to the pull request (the workflow commits the new PNGs to the PR branch, then removes the label; same-repo PRs only), or
  - Actions -> "Update screenshots" -> Run workflow on a branch (`workflow_dispatch`; only available once the workflow exists on `main`).
    The workflow runs Playwright with `--update-snapshots` on Linux and refuses to run on `main`.
- Commits pushed with the default `GITHUB_TOKEN` do not trigger the `pull_request` CI; push an empty commit or re-run checks afterwards.
- The Playwright container tag in both workflows must match the `@playwright/test` version in `package.json`; update them together.

## Rules

- Always add or update tests for new behaviour.
- Never persist text the user writes (no localStorage, sessionStorage, cookies, IndexedDB, databases, files or logs).
- Conventional commits (`feat:`, `fix:`, `test:`, `chore:` ...), one PR per issue, never push to `main`.
- All therapist data is fictional and must be labelled as demo in the UI and in data files.
- Never skip, delete, or weaken a test, lint rule, or type check to make CI
  pass. If a check fails, fix the cause or stop and explain in the PR.
