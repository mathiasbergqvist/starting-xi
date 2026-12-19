# Working on Starting XI

This is a personal hobby project intended for a public personal GitHub repository named `starting-xi`. Use personal accounts and public npm dependencies. The repository must remain independent of company infrastructure, credentials and caches.

## Start here

1. Read [README.md](README.md) for setup and current commands.
2. Read [PROJECT_PLAN.md](PROJECT_PLAN.md) for milestone order and open decisions.
3. Read the relevant [specifications](docs/specs/README.md) before changing behavior.
4. On a new machine, follow [the continuation guide](docs/CONTINUING.md).

Inspect the working tree, Git remote and existing workflows before resuming a milestone. The owner is transferring the project to a personal Mac; GitHub setup may have advanced since these documents were written. Mark work complete only after verifying it.

## Repository layout

- Application and lockfile: `starting-xi/`.
- Product and technical specifications: `docs/specs/`.
- GitHub Actions live at the repository root in `.github/workflows/`.
- Both the root and application `.npmrc` files are required and should be tracked. The dependency-source check reads both.

## Current implementation

Next.js App Router, React, TypeScript, CSS Modules and Vitest. Vitest uses Vite as its test transformer; Next.js serves the app and route handlers. Manchester United is the only implemented team, using fixture data. The page returns public clues, while a server-only service checks guesses. The casual round and score remain client-owned and are not authoritative. No football API, database, accounts or scoreboard are implemented.

Next.js App Router and the manager/stadium quiz rules were selected for milestone 2. The API provider, persistent storage, identity and leaderboard rules remain open decisions.

## Commands

Use Node.js `26.15.1` and npm `12.2.3`. Run inside `starting-xi/`:

Select Node `26.15.1` with your version manager first (`nvm use 26.15.1` when using nvm).

```sh
npm ci
npm run check:dependencies
npm run format:check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run dev
```

Install npm `12.2.3` with `npm install --global npm@12.2.3` if Node's bundled npm differs. ESLint includes React Hooks, accessibility and security rules. Playwright covers desktop and mobile Chromium. The GitHub Actions quality workflow runs the checks on pull requests and pushes to `main`.

## Implementation guidance

- For React refactors, follow `.github/skills/react/SKILL.md` and `.github/skills/css-modules/SKILL.md`; use `.github/skills/accessibility/SKILL.md` when changing interactive or informational UI.
- Keep the quiz reducer and name matching independent of React, network access and storage.
- Preserve the confirmed game rules in [the product spec](docs/specs/product.md). Add meaningful regression coverage when changing game behavior.
- Keep player identity separate from lineup-specific shirt numbers, roles and pitch positions.
- Keep full answer records in server-only code. Pass only public clue DTOs to Client Components. Current guess/reveal routes support casual play and do not provide competitive score integrity.
- Keep future provider-specific response shapes behind a data adapter. Use deterministic fixtures in tests.
- Retain the public-npm configuration and dependency-source check. Avoid machine-specific paths, registry credentials and corporate services in project files.
- Future API secrets belong on the server. Competitive score validation must be authoritative on the server before publishing a leaderboard.
- Update the relevant spec when behavior changes and the plan when verified milestone work is completed. Clearly distinguish existing behavior, confirmed requirements and proposals.

These documents provide project context; later explicit user instructions can revise the plan and specifications.
