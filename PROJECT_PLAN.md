# Starting XI project plan

Updated: 19 December 2026

Build a dependable, independently owned football quiz in small, working releases. Keep the existing game playable throughout the work. Complete the delivery foundation before expanding the data and features.

## Project constraints

- This is a personal hobby project. Use personal GitHub, hosting, API and database accounts.
- Dependencies must resolve from public npm. Company registries, credentials, caches and workspace services must not be required.
- Preserve the bright design, pitch layout and existing player rules: a curated all-fit XI, position-specific guesses, bounded spelling tolerance and three shared mistakes. The round now also has manager and home-stadium targets.
- Count only correctly guessed players. Distinguish missed and unattempted players in results.
- Keep costs small and predictable. Choose paid services only when their value and cost are understood.
- Include each team's manager and home stadium in its quiz alongside the eleven player targets. Their round rules and presentation remain open for Milestone 2.

## Verified baseline

- [x] Manchester United quiz works with a reviewed local dataset.
- [x] Game logic and name matching are separated from the UI.
- [x] Nine automated tests and the production build pass.
- [x] Desktop and mobile gameplay have been checked in a browser.
- [x] Dependencies install from an empty public-npm cache with company configuration and credentials excluded.
- [x] `npm run check:dependencies` checks package sources and integrity metadata.

The current application is in `starting-xi/`. It uses Next.js App Router, React, TypeScript, CSS Modules and Vitest (with Vite as its test transformer). The Milestone 1 Vite baseline passed on 8 December 2026. Milestone 2 passed a clean install and all local quality checks on 19 December 2026; its GitHub CI run will follow when a pull request is opened.

## Specifications and handoff

The [specification index](docs/specs/README.md) links the product, architecture, data and delivery requirements to these milestones. [AGENTS.md](AGENTS.md) gives coding assistants a repository-local entry point. Follow the [personal Mac continuation guide](docs/CONTINUING.md) when transferring the project.

The initial repository has been pushed to the personal GitHub account; the user will continue on a personal Mac. Repository name `starting-xi` and public visibility are confirmed. Git is initialized locally on `main`, and `origin` points to the personal `mathiasbergqvist/starting-xi` repository. Initial commit `23676bf` and its push to `origin/main` are verified. Personal Mac setup remains pending.

## Milestone 1 — Personal GitHub and CI

Status: complete. The PR was merged, GitHub Actions passed, the `main` ruleset requires the quality check, and the `v0.1.0` tag points to the current `main` commit.

- [x] Confirm repository name `starting-xi` and public visibility.
- [x] Record personal owner `mathiasbergqvist` and configure `origin` as `https://github.com/mathiasbergqvist/starting-xi.git`.
- [x] Initialize Git at the workspace root with branch `main`.
- [x] Review the project files and preserve the working baseline in initial commit `23676bf`.
- [x] Create and push the `v0.1.0` tag for the verified baseline. Confirmed on 8 December 2026 to point to current `main` commit `b99a5c9`.
- [x] Push the initial project to the personal repository on `main`. Application code is in `starting-xi/`; future workflows belong in the repository's `.github/workflows/` directory.
- [x] Pin Node.js `24.23.0` and npm `12.2.3`; remove the npm 11.5 optional-peer workaround after a clean install with npm 12. Clean installs were verified locally and in GitHub Actions.
- [x] Add Prettier, ESLint with React Hooks, JSX accessibility and security rules, and a standalone TypeScript check.
- [x] Configure GitHub Actions for dependency-source checks, formatting, lint, type checking, unit tests, Playwright and production build on pull requests and pushes to `main`. The first remote run passed.
- [x] Add deterministic Playwright coverage for a correct guess, three-mistake cutoff, final counts, restart and mobile answer-panel focus. Local desktop/mobile Chromium runs pass.
- [x] Merge the milestone work through a pull request and create a ruleset requiring the quality check on `main`.

Done when: a clean checkout passes CI, the quality check is required for changes to `main`, and the current game remains playable. Tests use controlled fixtures rather than live football API calls. The owner chose to rely on the successful CI run and required check instead of deliberately breaking the workflow to test its failure path.

## Milestone 2 — Framework and server foundation

Status: implementation and local verification complete (19 December 2026); the updated Node.js 26.15.1 pin still needs CI verification.

- [x] Record the framework decision: Next.js App Router, selected by the owner on 19 December 2026.
- [x] Introduce the chosen server structure using the existing fixture data. Reuse the matching logic and visual design; keep the quiz reducer independent from data and networking.
- [x] Separate data access from UI components and define public clue data separately from answer records. Unit tests verify the public fixture omits canonical answers.
- [x] Extend the quiz domain to include manager and home-stadium targets. The owner confirmed one guess each, one point each when correct, the shared three-mistake budget, and a 13-target completion condition.
- [ ] Verify the Node.js 26.15.1 and npm 12.2.3 runtime pins in GitHub Actions before marking the toolchain update complete.
- [x] Define and verify the public-data, guess-check and final-answer routes. Document the future authoritative round API. Current route responses are for casual play and do not provide competitive score integrity.

Done: the application works locally in the chosen architecture, all checks pass, and client/server responsibilities are documented. Football API access is not a prerequisite for this milestone. The initial page and client bundle were checked to confirm they contain no canonical player, manager or stadium answers. GitHub CI has not yet run for this feature branch.

## Milestone 3 — Vercel delivery

Status: after milestone 2.

- [ ] Connect a personal Vercel project to the personal GitHub repository, with the correct application root and pinned runtime.
- [ ] Configure pull-request previews and production deployment from `main`. Deployment jobs must depend on successful quality checks; choose one production deployment path to avoid duplicate or unchecked releases.
- [ ] Establish separate development, preview and production environment settings. Document required variables in an example file without secrets.
- [ ] Verify a deployed quiz round and document how to restore the previous working deployment.

Done when: a pull request produces a usable preview, failed checks prevent the production deployment job, and an eligible change on `main` reaches the production URL.

## Milestone 4 — API-backed Manchester United data

Status: after milestone 3.

- [ ] Evaluate providers against current squad coverage, required fields, freshness, usage limits, cost and permitted data/asset use. Verify access with sample responses before committing to a provider.
- [ ] Implement a server-side provider adapter and validate incoming player IDs, names, shirt numbers, positions and nationalities.
- [ ] Add sourced, reviewed manager and home stadium records to the Manchester United team data, with accepted answer forms and review metadata.
- [ ] Keep the all-fit strongest-XI selection curated. Use API facts to support that selection and document any manual overrides.
- [ ] Cache reviewed lineup snapshots with a revision ID, source and review/fetch date. A round keeps the same snapshot until it finishes.
- [ ] Define refresh frequency, request limits, timeouts and last-known-good behavior. Refresh player data independently of individual guesses.
- [ ] Retain local fixtures for tests and development. Add useful loading, empty and unavailable states to the UI.

Done when: United runs from a validated API-backed snapshot, upstream failure has a tested fallback, and refreshed data cannot alter an active round.

## Milestone 5 — More teams

Status: after milestone 4.

- [ ] Generalize team selection, routing, nationality display and formations so they are driven by team data.
- [ ] Add a small initial batch of clubs; proposed target: at least three teams in total and two formations.
- [ ] Include each team's manager and home stadium as quiz targets, with source and accepted-answer metadata.
- [ ] Verify each XI, accepted names, shirt numbers, nationalities and pitch placement. Cover duplicate surnames and other matching edge cases.

Done when: each available team has a complete reviewed lineup, manager and home stadium, and supports a full quiz without team-specific UI code.

## Milestone 6 — Persisted results and optional leaderboard

Status: optional; decide scope after the earlier milestones.

- [ ] Choose personal bests, a public leaderboard, or both. Decide whether players use accounts or a guest identity, and whether first attempts or repeat attempts count.
- [ ] Choose a personal database service and add migrations, separate test/production data, and a backup/recovery approach.
- [ ] Before accepting competitive scores, make the server authoritative for round identity, lineup revision, guesses, mistakes and final results. Reject forged scores and handle duplicate submissions safely.
- [ ] Save results with the team, lineup revision and rules version. Group comparable results together and define ranking/tie rules.

Done when: results survive reloads and deployments, rankings follow the documented rules, and clients cannot submit arbitrary final scores.

## Ongoing delivery standards

- Keep each pull request focused and leave the application usable after merging.
- Add tests for changed behavior; retain the core game-rule and browser checks.
- Check keyboard use, visible focus, contrast and mobile layouts when the UI changes.
- Introduce error reporting and API usage monitoring with the hosted server/API features. Add dependency update automation with CI.
- Update this plan as decisions are made and milestones are completed. Record evidence of completion rather than marking planned work as done.

## Open decisions

| Decision                       | Current proposal                                                                                                                                                 | Needed before      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Personal GitHub owner/URL      | `mathiasbergqvist` / `https://github.com/mathiasbergqvist/starting-xi.git` — origin and initial push verified                                                    | Confirmed          |
| Repository name                | `starting-xi` — confirmed                                                                                                                                        | Confirmed          |
| Repository visibility          | Public — confirmed                                                                                                                                               | Confirmed          |
| Repository license             | Not selected                                                                                                                                                     | Choosing a license |
| Server framework               | Next.js App Router — selected 19 December 2026                                                                                                                   | Resolved           |
| Hosting account/project        | Personal Vercel account                                                                                                                                          | Milestone 3        |
| Football data provider         | Evaluate sample coverage before choosing                                                                                                                         | Milestone 4        |
| Additional clubs               | Choose a small first batch                                                                                                                                       | Milestone 5        |
| Manager and stadium quiz rules | Two additional one-guess targets; each adds one point; wrong guesses use the shared three-mistake budget; rounds end at 13 resolved targets or the third mistake | Resolved           |
| Scoreboard scope and identity  | Optional; decide later                                                                                                                                           | Milestone 6        |

## Implementation references

- [GitHub Actions: building and testing Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
- [Playwright: setting up CI](https://playwright.dev/docs/ci-intro)
- [Next.js: server and client components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Vercel: GitHub Actions deployment](https://vercel.com/docs/git/vercel-for-github#using-github-actions)

Check current service capabilities, supported runtimes and pricing when implementing each milestone.
