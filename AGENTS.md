# Agent instructions

- Verify claims by actually running the relevant commands. Report any check you could not run.
- Never read, write, or print secrets or `.env` files. `.env.example` documents variable names and comments only.
- Never run SQL against a remote database.
- Never push or deploy unless explicitly told to.
- Propose structural changes and wait for approval before executing them.
- Keep commits small and use Conventional Commits.
- Route all user-facing strings through the locale message files. Use interpolation for clinic data from `src/lib/config/clinic.ts`.
- Use logical Tailwind utilities such as `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, and `end-*`. Never use left or right utilities for directional layout.
- Store times in UTC and display them in `Asia/Damascus`.
- Use fictional data in development, tests, and demos.
