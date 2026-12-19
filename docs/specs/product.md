# Product specification

Status: confirmed rules and implemented behavior for the 13-target quiz.

Roadmap: [project plan](../../PROJECT_PLAN.md). Data selection: [data spec](data.md).

## Experience

Starting XI is a football/soccer quiz. Players inspect eleven shirts arranged on a green pitch and also name the club's manager and home stadium. Use a bright layout with clean cards, readable clues and responsive controls.

The first club is Manchester United's men's first team. The quiz represents a curated strongest XI from the reviewed squad, assuming everyone is fit. It is an editorial selection with a visible review date and source links.

## Team-level quiz targets

Each team's quiz includes its manager and home stadium as team-level targets, separate from the eleven lineup positions. Each has one guess and is worth one point. Incorrect answers consume the same three-mistake budget, reveal and lock the target, and count as missed. An unresolved target at round end is unattempted and its answer is revealed for review.

The interface presents a manager prompt and a home-stadium prompt. Answer records carry explicit accepted forms, source and review date. The first team fixture accepts Mauricio Pochettino and Old Trafford; future naming variants require explicit reviewed aliases.

## Round rules

| ID      | Requirement                                                                                                                                                                                          |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GAME-01 | A round contains eleven lineup positions, each linked to one player, plus a manager target and a home-stadium target.                                                                                |
| GAME-02 | Show position, shirt number and nationality before a player guess. Keep answer names out of public clues and accessible labels until revealed. The selected-player panel spells out the nationality. |
| GAME-03 | Selecting a shirt or a team-level target selects that target. A submitted name applies only to that target.                                                                                          |
| GAME-04 | A correct answer reveals and locks its target and adds one point.                                                                                                                                    |
| GAME-05 | A wrong answer consumes one shared mistake, reveals the correct answer and locks the target as missed. It earns no point.                                                                            |
| GAME-06 | There are three mistakes across the entire round and no timer.                                                                                                                                       |
| GAME-07 | End the round when all thirteen targets are resolved or the third mistake is used. Further submissions cannot change the result.                                                                     |
| GAME-08 | At the end, reveal remaining answers while classifying targets as unattempted. Report correct, missed and unattempted separately. These counts sum to thirteen.                                      |
| GAME-09 | Empty or punctuation-only guesses, guesses without a selected target, and repeat submissions on a locked target have no effect.                                                                      |
| GAME-10 | Restart clears score, mistakes, answers, selection and feedback. Confirm a restart when a round with resolved targets is still active.                                                               |

Selecting an already resolved target allows reviewing its clues and answer. Returning to team selection preserves an active round in memory. Selecting the team after a finished round starts a fresh one. A browser reload currently starts over; saved progress is not implemented.

## Matching policy

Implemented in [matching.ts](../../starting-xi/src/game/matching.ts). Matching compares a guess against the selected target's canonical answer and explicit aliases. Player answers additionally reject another squadmate's exact accepted name.

1. Normalize accents using NFD, convert to lowercase, and remove non-`a–z` characters. Spaces and punctuation therefore do not affect a match.
2. Accept an exact normalized canonical name or alias.
3. Reject an exact accepted name belonging only to another player in the quiz.
4. For approximate matching, measure against each normalized accepted form: up to four letters allows zero edits; five to eight allows one; nine or more allows two. An adjacent transposition counts as one edit.
5. Approximate guesses need at least four normalized letters. Reject truncated prefixes of an accepted form and guesses outside its length/edit allowance.

The allowance uses the length of the accepted form being compared. A full name and its surname alias can therefore have different allowances. Arbitrary first names are not accepted unless explicitly listed as an alias.

Current limitation: normalization retains ASCII letters after accent decomposition. Support for other scripts and letters that do not decompose needs explicit work and tests as teams are added. Decide the policy for shared surname aliases before publishing a lineup where they are ambiguous.

## Acceptance cases

| Case                                                                                 | Expected result                                                                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Thirteen correct answers                                                             | Finish at 13/13; zero missed and zero unattempted.                                                     |
| One correct answer followed by three wrong answers                                   | Finish with four resolved targets; three missed and nine unattempted.                                  |
| Twelve correct answers and one wrong answer                                          | Finish at 12/13; one missed and zero unattempted, even with mistakes remaining.                        |
| Submit a correct name after a target was missed                                      | Keep it missed; score and mistake count stay unchanged.                                                |
| Enter an accepted player, manager or stadium name                                    | Reveal only the selected answer and preserve the mistake allowance.                                    |
| Submit a blank, another player's name for a player target, or an incomplete fragment | Blank has no effect; a valid non-empty wrong guess consumes one mistake and locks the selected target. |
| Restart or play again                                                                | Return to thirteen hidden targets, zero points and three available mistakes.                           |

Automated coverage includes [quiz.test.ts](../../starting-xi/src/game/quiz.test.ts), data-boundary tests and a desktop/mobile browser flow covering player, manager and stadium answers.

## Usability

- Support mouse, touch and keyboard selection, labelled input, visible focus and announced answer/result feedback.
- Keep clues readable and player markers selectable on desktop and mobile. Selecting a shirt on mobile should bring answer entry into view.
- Keep the rules available during play and distinguish correct/missed states with more than color alone.
- Hints, timed modes, multiplayer, accounts and saved scores are future product choices. The [plan](../../PROJECT_PLAN.md) defines when they are considered.
