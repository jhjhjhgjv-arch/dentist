# Frontend onboarding

## Get started

Install Git, Node.js 24 (from [`.nvmrc`](../.nvmrc)), and pnpm 12.16.1 (from the `packageManager` field in [`package.json`](../package.json)). Choose a coding agent and have it read [`AGENTS.md`](../AGENTS.md) before it makes changes.

Sign in to GitHub as `jubranemadkamel` and accept the [repository invitation](https://github.com/jhjhjhgjv-arch/dentist/invitations). Then run:

```sh
git clone https://github.com/jhjhjhgjv-arch/dentist.git
cd dentist
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:3000>. Arabic is at `/ar` and English is at `/en`. If PowerShell blocks the pnpm script, use `pnpm.cmd`.

## Project scripts

| Command                             | Purpose                                                 |
| ----------------------------------- | ------------------------------------------------------- |
| `pnpm dev`                          | Start the Next.js dev server                            |
| `pnpm lint`                         | Run ESLint                                              |
| `pnpm typecheck`                    | Generate route types and run TypeScript checks          |
| `pnpm test`                         | Run Vitest                                              |
| `pnpm test:e2e`                     | Run the Playwright browser test                         |
| `pnpm build`                        | Build Next.js for production                            |
| `pnpm format` / `pnpm format:check` | Apply or check Prettier formatting                      |
| `pnpm preview`                      | Build with OpenNext and start a local Worker preview    |
| `pnpm cf-typegen`                   | Generate Worker types with Wrangler                     |
| `pnpm deploy`                       | Deploy to Cloudflare Workers when explicitly authorized |

Before running browser tests, install Chromium with `pnpm exec playwright install --only-shell chromium`. On Ubuntu, use `pnpm exec playwright install --with-deps --only-shell chromium` to install the browser and OS dependencies.

## Ownership

| Paths                                         | Code owners                              |
| --------------------------------------------- | ---------------------------------------- |
| `/src/app/`, `/src/components/`, `/messages/` | `@jubranemadkamel`                       |
| `/src/server/`, `/supabase/`                  | `@jhjhjhgjv-arch`                        |
| `/src/lib/contracts/`                         | `@jhjhjhgjv-arch` and `@jubranemadkamel` |

Review shared contract changes together before dependent work proceeds. See [CODEOWNERS](../.github/CODEOWNERS).

## Pull requests

Branch from up-to-date `main` and use a descriptive name under `feat/...`, `fix/...`, or `chore/...`. Keep commits small and use Conventional Commits. Push the topic branch and open a PR against `main`. Never push directly to `main`. The branch ruleset requires a PR, one approval, resolved conversations, and green `ci` and `worker-build` checks. New commits dismiss stale approvals.

- [ ] Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.
- [ ] Check RTL on `/ar` and LTR on `/en`.
- [ ] Keep secrets and `.env` files out of the commit.
- [ ] Put user-facing strings in the locale files under `messages/`.

If CI fails, open the failed job and find the first failing step. Reproduce that command locally where possible. For `worker-build`, use Linux to match the runner. Push the fix to the same PR branch and wait for both checks to pass before merging. If you cannot reproduce the failure, share the failing step and error in the PR.

## Agent rules

Have your agent verify claims by running the relevant commands and report any checks it could not run. It must keep commits small and use Conventional Commits, propose structural changes and wait for approval, push or deploy only when explicitly authorized, and never run SQL against a remote database. It must never read, write, or print secrets or `.env` files and must use fictional data for development, tests, and demos.

Route UI strings through locale files and interpolate clinic data from `src/lib/config/clinic.ts`. Use logical Tailwind utilities such as `ms-*`, `pe-*`, and `start-*` for bidirectional layouts. Store times in UTC and display them in `Asia/Damascus`.
