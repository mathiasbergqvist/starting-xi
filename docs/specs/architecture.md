# Architecture specification

Status: implemented baseline plus planned boundaries for [milestones 2 and 6](../../PROJECT_PLAN.md).

## Current structure

The application in `starting-xi/` is a React/TypeScript client rendered with `createRoot` and built by Vite. It uses hooks and a pure reducer for round state. All player records and answers are bundled in the client. Name hiding currently serves the casual quiz experience; it does not protect answers from inspecting the JavaScript.

There are no Server Components, API routes, database, authentication or external football-data requests in the current implementation.

| Responsibility | Current code |
| --- | --- |
| Team selection, pitch interactions, answer entry and results | [App.tsx](../../starting-xi/src/App.tsx) |
| SVG shirts, flags, pitch lines and monogram | [Visuals.tsx](../../starting-xi/src/components/Visuals.tsx) |
| Name normalization and bounded matching | [matching.ts](../../starting-xi/src/game/matching.ts) |
| Round transitions and scoring | [quiz.ts](../../starting-xi/src/game/quiz.ts) |
| Domain types and Manchester United fixture | [teams.ts](../../starting-xi/src/data/teams.ts) |
| Rule/matching/data tests | [quiz.test.ts](../../starting-xi/src/game/quiz.test.ts) |
| Responsive styling | [styles.css](../../starting-xi/src/styles.css) |

## Boundaries to preserve

- **Domain logic:** matching, round transitions and scoring remain deterministic and independent of React, network calls and storage. React dispatches actions and renders the result.
- **Team data:** player identity and accepted names are separate from lineup-specific shirt number, role and pitch position.
- **Provider integration:** map external responses into the project's domain model through a server-side adapter. UI components should not depend on a vendor's response format.
- **Testing:** use controlled fixture data. API availability must not determine whether ordinary tests pass.

## Proposed server direction

Next.js App Router is recommended for milestone 2, but the framework decision remains open. Record the choice in the plan before migrating. Retaining Vite with a small API is still an option.

The intended responsibilities are:

| Layer | Planned responsibility |
| --- | --- |
| Server-rendered page/data layer | Load team metadata and reviewed quiz snapshots. |
| Interactive client | Pitch selection, input, accessible feedback and presentation. |
| Server services | Provider credentials, imports, validation, caching and later authoritative round handling. |
| Persistent storage, when introduced | Reviewed snapshot revisions and/or completed round results as required by the chosen scope. |

Introduce this structure with fixture data first, preserving the existing UI and rules. The framework transition should be verified before coupling it to a live provider.

## Data returned to the browser

Before introducing protected answers or competitive scoring, define separate public clue and server answer records. Clues include a position identifier, role, number and nationality. Server answer records additionally hold player identity and accepted names.

Passing answer records as Client Component props or returning them in initial API responses exposes them to the browser. Using Server Components alone does not establish a protected answer boundary.

## Competitive round handling

Planned for the [optional scoreboard milestone](../../PROJECT_PLAN.md). The server must determine a round's snapshot, submitted guesses, locked positions, mistakes and final score. Do not trust a browser-submitted score as proof of play.

Handle retries without charging twice, reject updates to finished/locked positions, and define the replay/ranking policy before publishing scores. Persist durable records in the chosen storage service rather than relying on a process surviving a deployment.

Still open: endpoint shapes, round/session identity, storage technology, guest versus signed-in users, and the exact point at which casual round handling moves to the server.
