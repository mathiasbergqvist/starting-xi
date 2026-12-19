# Data specification

Status: current fixture contract with player, manager and stadium records; provider requirements remain planned for [Milestones 4 and 5](../../PROJECT_PLAN.md).

## Current dataset

[teams.ts](../../starting-xi/src/data/teams.ts) defines player, lineup, team-level answer and public clue types, and contains Manchester United's fixture. The curated XI review date is 25 November 2026. Preserve that date until the underlying facts and selection have actually been reviewed again.

The fixture also contains the current head coach, Mauricio Pochettino, and home stadium, Old Trafford. Each record is separate from player and lineup data and includes accepted forms, a source and a review date of 19 December 2026. The head-coach record is checked against the [official club update](https://www.manutd.com/en/news/mauricio-pochettino-press-conference-after-crystal-palace-13-dec-2026); the stadium record is checked against the [official visiting supporters guide](https://www.manutd.com/en/club/visit-old-trafford/visiting-supporters-guide). Add alternate or sponsored stadium names only as reviewed aliases.

`toPublicTeam` removes player IDs, player names and aliases from the page/API clue model. Complete answer records are consumed by the server data service. Current answer routes reveal a checked answer or requested final-review answers, so this is not protection against direct API enumeration.

The current first-team selection assumes everyone is fit. Shirt numbers and nationalities are clues, and position coordinates produce a schematic formation rather than live tracking data. Nationality represents the sporting nationality used for the clue, not the player's birthplace.

## Lineup integrity

| ID      | Requirement                                                                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DATA-01 | A published quiz has eleven uniquely identified slots and eleven distinct players, plus one manager and one home-stadium answer record.                        |
| DATA-02 | Each slot resolves to a player with a display name, nationality, country identifier and explicit accepted aliases.                                             |
| DATA-03 | Shirt numbers are positive integers and unique within that XI. Store them with the lineup rather than treating them as permanent player identity.              |
| DATA-04 | Each slot has a role, human-readable role name, and valid percentage coordinates inside the pitch. Verify that markers remain usable for the chosen formation. |
| DATA-05 | Store source links, a review date and a clear statement that the all-fit XI is curated.                                                                        |
| DATA-06 | Support every country's displayed clue for a newly added team. The initial country-code union and SVG flags cover only the current fixture's countries.        |

The existing integrity test covers part of this contract. Expand validation with the importer and additional teams.

## Provider integration

Provider selection is open. API-Football is a previously researched candidate, not an installed dependency or a committed service. Verify current coverage, terms, cost, required fields and sample responses before choosing it.

The server-side adapter must:

- Keep provider credentials in server environment settings, separate from browser-exposed variables and the repository.
- Map stable provider/player identifiers into domain records and validate required fields before publishing a snapshot.
- Distinguish current squad facts from match-specific appearances and shirt numbers.
- Keep the curated all-fit XI and formation policy explicit. Fetching a squad or predicted match lineup does not itself select the agreed quiz.
- Keep accepted name aliases under project control and test matching edge cases when importing new names.

## Snapshot and refresh policy

Planned requirements:

1. Publish validated snapshots with a stable revision ID and source/fetch metadata. Keep editorial review time distinct from automatic fetch time.
2. Start a round against one immutable snapshot. A transfer, refresh or deployment must not change its answers halfway through.
3. Cache upstream data and refresh independently of individual guesses. Choose frequency and limits after examining provider coverage and pricing.
4. Retain the last valid snapshot if refresh fails validation or the provider is unavailable. Label its freshness honestly.
5. If no valid snapshot exists, show a clear unavailable state. Do not fabricate missing players, numbers or nationalities.
6. Preserve deterministic fixtures for tests and development as production data becomes API-backed.

Before publishing additional teams, verify a full round for each one, including surnames/aliases, flags, formation placement and source metadata. The proposed first expansion is at least three teams and two formations; the actual clubs remain open.

## Acceptance cases for integration

- A valid provider response produces a complete reviewed quiz through the domain adapter.
- Missing nationality, duplicate players, invalid numbers or unresolved positions prevent publishing that snapshot.
- Provider timeout or invalid refresh preserves the last valid snapshot and existing rounds.
- A new revision is available for new rounds while active rounds retain their original revision.
- Routine tests use fixtures and do not spend provider quota.
