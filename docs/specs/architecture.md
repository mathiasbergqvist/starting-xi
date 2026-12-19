# Architecture specification

Status: Next.js foundation implemented for [Milestones 2 and 6](../../PROJECT_PLAN.md).

## Current structure

The app in `starting-xi/` uses Next.js App Router, React and TypeScript. `src/app/page.tsx` is a server component that loads a safe public team model and passes it to the interactive client. The complete fixture and accepted answer records are used by server-only data services. The client owns the casual round state and visual presentation.

There is no database, authentication, external football-data request or authoritative persisted round service. Reloading starts a fresh round.

| Responsibility                                        | Current code                                                                                                                        |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Server-rendered page and metadata                     | [src/app/page.tsx](../../starting-xi/src/app/page.tsx), [layout.tsx](../../starting-xi/src/app/layout.tsx)                          |
| Public clue, guess-check and answer-review routes     | [src/app/api/teams/[teamId]](../../starting-xi/src/app/api/teams)                                                                   |
| Full Manchester United fixture and public DTO mapping | [teams.ts](../../starting-xi/src/data/teams.ts)                                                                                     |
| Server-only data access and answer matching           | [service.ts](../../starting-xi/src/data/service.ts)                                                                                 |
| Interactive team and round UI                         | [components/app/App.tsx](../../starting-xi/src/components/app/App.tsx), [game-screen](../../starting-xi/src/components/game-screen) |
| Manager/stadium controls                              | [team-targets](../../starting-xi/src/components/team-targets)                                                                       |
| Name normalization and bounded matching               | [matching.ts](../../starting-xi/src/game/matching.ts)                                                                               |
| Client round transitions and scoring                  | [quiz.ts](../../starting-xi/src/game/quiz.ts)                                                                                       |
| Co-located component tests and CSS Modules            | Each component directory under [components](../../starting-xi/src/components)                                                       |

Vitest uses Vite as its React test transformer. Vite does not serve the application; development and production use Next.js. The browser suite starts Next.js on localhost.

## Boundaries to preserve

- **Domain logic:** matching is deterministic and independent of React, network calls and storage. The client reducer only records a server-checked result and applies the shared mistake/score rules.
- **Team data:** player identity and accepted names are separate from lineup-specific shirt number, role and pitch position. Manager and stadium answer records remain separate from player records.
- **Public clues:** the page and `GET /api/teams/{teamId}` return lineup clues and two team-level prompts without canonical answer names, aliases or player IDs.
- **Provider integration:** map external responses into the project's domain model through a server-side adapter. UI components should not depend on a vendor response format.
- **Styling and tests:** retain local CSS Modules and place React component tests next to their component. Use deterministic fixture data.

## Current route contracts

| Route                             | Current behavior                                                                                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `GET /api/teams/{teamId}`         | Return public team metadata, player clues and manager/stadium prompts. Unknown teams return 404.                 |
| `POST /api/teams/{teamId}/guess`  | Accept `{ targetId, guess }`; return `{ correct, answerName }` for a known target. It does not keep round state. |
| `POST /api/teams/{teamId}/reveal` | Accept `{ targetIds }`; return the requested canonical answers for end-of-round review.                          |

These endpoints support a casual client-owned round. Requests are not bound to a round identity, and clients can call the routes directly. They do not prevent answer enumeration, forged scores or replay. No competitive result may rely on the client-reported score or current API behavior.

## Proposed authoritative round API

Before adding a public leaderboard or accepting competitive scores, move round transitions to the server. A small contract to evaluate in the scoreboard milestone is:

| Route                                | Proposed responsibility                                                                                                     |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `POST /api/rounds`                   | Create a server-owned round bound to a team snapshot and rules version; return an opaque round ID and public clues.         |
| `POST /api/rounds/{roundId}/guesses` | Validate a selected target and guess against the round snapshot, apply mistake/lock rules once, and return public feedback. |
| `GET /api/rounds/{roundId}`          | Return current public progress and results without answer records for unresolved targets.                                   |

Exact session identity, persistence, retry protection, replay policy and expiry remain open until that milestone. Server code must validate inputs and never accept a browser-submitted score as proof of play.

## Data returned to the browser

The `PublicTeamQuiz` shape contains team metadata, the eleven player clues and the manager/stadium prompts. It does not contain player IDs, display names or aliases. `AnswerRecord` keeps the canonical name, accepted forms, source and review date in the fixture. The `server-only` marker guards the data service from accidental client imports.

The current guess and reveal routes return answer names in their responses. This is appropriate only for the casual non-competitive game and is not an authoritative secrecy boundary. If the product requires protected answers, rate limits and round state must be enforced on the server before publishing competitive play.

## Deployment and runtime

Use the Node.js server output of Next.js for full route-handler support. Static export is not the selected architecture because it cannot run these server routes. Vercel setup and deployment checks are Milestone 3. Provider credentials and API integrations remain out of scope until the data-provider milestone.
