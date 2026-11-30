# Smile Clinic

An Arabic-first dental clinic demo. The foundation serves a public home and a doctor dashboard placeholder in Arabic and English. Booking, authentication, and database integration are future work. Use fictional data only.

## Local setup

Use Node.js 24 and standalone pnpm 12.16.1. On Windows, run the following in PowerShell from the repository root.

```powershell
node -v
pnpm -v
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium
pnpm dev
```

If PowerShell blocks the pnpm script, use `pnpm.cmd` in place of `pnpm`. On Ubuntu, install Chromium and its OS dependencies with `pnpm exec playwright install --with-deps --only-shell chromium`.

Open <http://localhost:3000>. The root redirects to `/ar`. English starts at `/en`. Each language has a `/dashboard` route beneath its locale prefix. The foundation runs without environment variables.

## Scripts

| Command                             | Purpose                                                            |
| ----------------------------------- | ------------------------------------------------------------------ |
| `pnpm dev`                          | Start the Next.js development server.                              |
| `pnpm lint`                         | Run ESLint with the Next.js config.                                |
| `pnpm typecheck`                    | Generate Next.js route types and run strict TypeScript checks.     |
| `pnpm test`                         | Run the Vitest suite.                                              |
| `pnpm test:e2e`                     | Start a local server and run the Playwright Chromium test.         |
| `pnpm build`                        | Build the Next.js production output.                               |
| `pnpm format` / `pnpm format:check` | Write or check Prettier formatting with LF line endings.           |
| `pnpm preview`                      | Build with OpenNext and start the local Workers runtime.           |
| `pnpm cf-typegen`                   | Generate local Wrangler types for the Worker.                      |
| `pnpm deploy`                       | Build and deploy to Cloudflare Workers when explicitly authorized. |

## Cloudflare Worker build and preview

The `worker-build` job verifies `pnpm exec opennextjs-cloudflare build` and smoke-tests `pnpm preview` on Linux by requesting `/en` from the local Worker.

On native Windows, both commands can fail with `EPERM` when OpenNext creates dependency symlinks. Windows Developer Mode and WSL are reported workarounds, not verified by us. [OpenNext Windows symlink issue](https://github.com/opennextjs/opennextjs-cloudflare/issues/414)

See the [Workers Builds deployment guide](docs/DEPLOYMENT.md) for dashboard settings.

## Structure

| Path                       | Purpose                                                         |
| -------------------------- | --------------------------------------------------------------- |
| `src/app/[locale]/`        | Localized App Router and the public and dashboard route groups. |
| `src/components/`          | Shared UI and future shadcn/ui components.                      |
| `src/i18n/`, `messages/`   | Request localization and Arabic and English catalogs.           |
| `src/lib/config/clinic.ts` | Clinic identity, supported locales, direction, and timezone.    |
| `src/lib/contracts/`       | Shared Zod contracts agreed by frontend and backend.            |
| `src/server/`, `supabase/` | Backend ownership and future database work.                     |
| `e2e/`, `docs/`            | Browser tests and project documentation.                        |

shadcn/ui is configured manually for Tailwind v4 and RTL. Component-specific packages belong with a future approved component change.

## Branch and PR workflow

Start each change on a branch from `main` with a descriptive name such as `feat/booking-form` or `feat/appointment-validation`. Keep commits small and use Conventional Commits. Open PRs against `main` and run lint, typecheck, tests, and build before review. CI runs on PRs and pushes to `main`.

Frontend owns routes, components, and messages. Backend owns server logic and Supabase. Both developers review shared contract changes before dependent work proceeds. Replace `@OWNER_B` in `.github/CODEOWNERS` once the second developer's GitHub handle is available. See [AGENTS.md](AGENTS.md) for agent rules.
