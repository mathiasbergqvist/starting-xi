# Starting XI

A football lineup quiz built with React, TypeScript and Vite. The application is in [`starting-xi/`](./starting-xi).

See the [project plan](./PROJECT_PLAN.md) for milestones, completion criteria and open decisions. The next milestone is a personal GitHub repository with automated quality checks.

## Project context

- [Specifications](docs/specs/README.md): product rules, architecture, data and delivery requirements linked to the plan.
- [Continue on a personal Mac](docs/CONTINUING.md): clone/setup steps, verification commands and a starter prompt for a fresh coding chat.
- [AGENTS.md](AGENTS.md): the repository entry point for coding assistants.

The personal GitHub repository is [mathiasbergqvist/starting-xi](https://github.com/mathiasbergqvist/starting-xi), with public visibility. Local Git is initialized on `main` and `origin` is configured; the initial commit and push remain pending. Clone the entire repository; the root configuration and docs are part of the project.

## Run locally

```sh
cd starting-xi
npm install
npm run dev
```

Open the URL Vite prints. `npm test` checks game rules and name matching; `npm run build` type-checks and creates the production site in `dist/`.

## Independent dependency installation

This is a personal project. Both project-level `.npmrc` files explicitly select `https://registry.npmjs.org/`. The lockfile resolves dependencies directly from public npm, and installation requires no company registry account, VPN, credentials or cache.

For a reproducible installation and verification:

```sh
cd starting-xi
npm ci
npm run check:dependencies
npm test
npm run build
```

`check:dependencies` rejects non-public package sources, registry overrides and missing integrity hashes. It can be added to GitHub Actions when CI is introduced. The `legacy-peer-deps` setting works around an npm 11.5 optional-peer resolver issue and is applied consistently to local and CI installations.

## Playing

Choose Manchester United, click a shirt on the pitch and submit the player's surname or full name. Position, shirt number and nationality are shown as clues. Three mistakes are shared across the round. An incorrect answer reveals and locks its position. The round ends after all positions are resolved or the third mistake. The final score counts correct answers, with missed and unattempted positions listed separately. Restart begins a fresh round.

Capitalization, accents, spacing and punctuation are ignored. Names of up to four letters must match exactly; names of five to eight letters allow one edit and longer names allow two. An adjacent letter swap counts as one edit. Short fragments and another squadmate's exact name are rejected. Empty submissions and repeated submissions on a resolved position cost no mistakes.

## Lineup and future teams

`starting-xi/src/data/teams.ts` contains the curated all-fit 4–2–3–1, reviewed on 25 November 2026. Squad membership and numbers were verified against Manchester United's official men's squad, and nationalities against UEFA. The selection and positions are editorial, not an official or automated best XI. The source links are available in the game's “About this lineup” panel.

The data model separates players, team information and lineup slots (role, shirt number and pitch coordinates). Add another `TeamQuiz` and extend the team-selection wiring to introduce more clubs. A future server-side API importer can map provider data into these types without replacing the matching or round logic. Store credentials server-side and publish reviewed quiz snapshots so ongoing rounds keep fixed answers.

Core code:

- `src/data/teams.ts`: reviewed player and lineup data.
- `src/game/matching.ts`: normalized, bounded name matching.
- `src/game/quiz.ts`: pure round state transitions and scoring.
- `src/game/quiz.test.ts`: rules, matching and data-integrity checks.
- `src/App.tsx`: team selection, pitch, answer panel and results.

The UI uses original SVG shirts, flags and a club monogram. Google Fonts provide the typefaces when available, with system-font fallbacks. Gameplay uses bundled data and makes no football API calls.
