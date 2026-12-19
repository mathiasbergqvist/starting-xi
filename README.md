# Starting XI

A football quiz built with React, TypeScript and Next.js App Router. The application is in [`starting-xi/`](./starting-xi).

See the [project plan](./PROJECT_PLAN.md) for milestone progress, completion criteria and open decisions. Milestone 1 is complete. Milestone 2's Next.js server foundation and 13 quiz targets are implemented and locally verified; its GitHub CI run will follow on a pull request.

## Project context

- [Specifications](docs/specs/README.md): product rules, architecture, data and delivery requirements linked to the plan.
- [Continue on a personal Mac](docs/CONTINUING.md): clone/setup steps, verification commands and a starter prompt for a fresh coding chat.
- [AGENTS.md](AGENTS.md): the repository entry point for coding assistants.

The personal GitHub repository is [mathiasbergqvist/starting-xi](https://github.com/mathiasbergqvist/starting-xi), with public visibility. Clone the entire repository; the root configuration and docs are part of the project.

## Run locally

```sh
cd starting-xi
npm ci
npm run dev
```

Use Node.js `24.23.0` and npm `12.2.3` (the repository pins them in `.nvmrc` and `starting-xi/package.json`). If you use nvm, select the version with `nvm use 24.23.0`. Open the URL Next.js prints. `npm run lint` checks Next.js, React Hooks, accessibility and security rules. `npm test` checks game rules and name matching; `npm run test:e2e` runs the desktop and mobile Chromium flows; `npm run build` type-checks and creates the production app in `.next/`.

## Independent dependency installation

This is a personal project. Both project-level `.npmrc` files explicitly select `https://registry.npmjs.org/`. The lockfile resolves dependencies directly from public npm, and installation requires no company registry account, VPN, credentials or cache.

For a reproducible installation and verification:

```sh
cd starting-xi
node --version # v24.23.0
npm install --global npm@12.2.3
npm --version # 12.2.3
npm ci
npm run check:dependencies
npm run format:check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

`check:dependencies` rejects non-public package sources, registry overrides and missing integrity hashes. The GitHub Actions quality workflow runs these same checks on pull requests and pushes to `main`. npm 12 resolves the lockfile without the former npm 11.5 `legacy-peer-deps` workaround.

## Playing

Choose Manchester United and name the eleven players, the current manager and the home stadium. Position, shirt number and nationality are shown for players. Each of the 13 targets is worth one point. Three mistakes are shared across the round; an incorrect answer reveals and locks that target. The round ends after all targets are resolved or the third mistake. Final results list correct, missed and unattempted targets separately. Restart begins a fresh round.

Capitalization, accents, spacing and punctuation are ignored. Names of up to four letters must match exactly; names of five to eight letters allow one edit and longer names allow two. An adjacent letter swap counts as one edit. Short fragments and another squadmate's exact name are rejected. Empty submissions and repeated submissions on a resolved target cost no mistakes.

## Lineup and future teams

`starting-xi/src/data/teams.ts` contains the curated all-fit 4–2–3–1, reviewed on 25 November 2026. Squad membership and numbers were verified against Manchester United's official men's squad, and nationalities against UEFA. The selection and positions are editorial, not an official or automated best XI. The manager and stadium records were checked against [Manchester United's current head-coach update](https://www.manutd.com/en/news/mauricio-pochettino-press-conference-after-crystal-palace-13-dec-2026) and [official stadium guide](https://www.manutd.com/en/club/visit-old-trafford/visiting-supporters-guide) on 19 December 2026.

The data model separates complete server records from public clues. The server page sends only position, shirt number and nationality clues to the interactive client. Guess checking and final answer reveals use route handlers, while round scoring remains in the browser and is not authoritative for a competitive scoreboard. API responses can be queried by users; a future competitive mode must move round state and score validation fully to the server.

Core code:

- `src/app/page.tsx`: server-rendered page that supplies public team clues.
- `src/app/api/teams/[teamId]/`: public clue, guess-checking and answer-reveal routes.
- `src/data/teams.ts`: reviewed full fixture and accepted answer records.
- `src/data/service.ts`: server-only data access and guess checking.
- `src/game/matching.ts`: normalized, bounded name matching.
- `src/game/quiz.ts`: pure round state transitions and scoring.
- `src/game/quiz.test.ts`: rules, matching and data-integrity checks.
- `src/components/app/`: interactive team selection and round UI.
- `src/components/team-targets/`: manager and stadium controls with local styles and tests.

The UI uses original SVG shirts, flags and a club monogram. Google Fonts provide the typefaces when available, with system-font fallbacks. Gameplay uses bundled data and makes no football API calls.
