# Product specification

Status: confirmed rules and implemented first-version behavior.

Roadmap: [project plan](../../PROJECT_PLAN.md). Data selection: [data spec](data.md).

## Experience

Starting XI is a football/soccer lineup quiz. Players choose a club, inspect eleven shirts arranged on a green pitch, and name the player at a selected position. Use a bright layout with clean cards, readable clues and responsive controls.

The first club is Manchester United's men's first team. The quiz represents a curated strongest XI from the reviewed squad, assuming everyone is fit. It is an editorial selection with a visible review date and source links.

## Planned team-level quiz targets

Each team's quiz will include its manager and home stadium in addition to the eleven player targets. They are team-level targets, not lineup positions. This is a confirmed product direction; the implementation is not part of the current eleven-player game.

Decide these rules in Milestone 2 before implementation:

- What clues and answer interface identify the manager and stadium.
- Which names and aliases are accepted, including alternate or sponsored stadium names.
- Whether correct answers add points, consume mistakes when wrong, and affect round completion.
- How manager and stadium results appear in review and final results.

## Round rules

| ID | Requirement |
| --- | --- |
| GAME-01 | A round contains exactly eleven lineup positions, each linked to one player. |
| GAME-02 | Show position, shirt number and nationality before a guess. Keep the name hidden in visible content and accessible labels until revealed. The selected-player panel spells out the nationality. |
| GAME-03 | Clicking a shirt selects the position. A submitted name applies only to that position. |
| GAME-04 | A correct answer reveals and locks the position and adds one point. |
| GAME-05 | A wrong answer consumes one shared mistake, reveals the correct name and locks the position as missed. It earns no point. |
| GAME-06 | There are three mistakes across the entire round and no timer. |
| GAME-07 | End the round when all eleven positions are resolved or the third mistake is used. Further submissions cannot change the result. |
| GAME-08 | At the end, reveal remaining names while classifying their positions as unattempted. Report correct, missed and unattempted separately. These counts sum to eleven. |
| GAME-09 | Empty or punctuation-only guesses, guesses without a selected position, and repeat submissions on a locked position have no effect. |
| GAME-10 | Restart clears the score, mistakes, answers, selection and feedback. Confirm a restart when a round with resolved positions is still active. |

Selecting an already resolved position allows reviewing its clues and answer. Returning to team selection preserves an active round in memory. Selecting the team after a finished round starts a fresh one. A browser reload currently starts over; saved progress is not implemented.

## Matching policy

Implemented in [matching.ts](../../starting-xi/src/game/matching.ts). Matching compares a guess against the selected player's canonical full name and explicit aliases, including the accepted surname.

1. Normalize accents using NFD, convert to lowercase, and remove non-`a–z` characters. Spaces and punctuation therefore do not affect a match.
2. Accept an exact normalized canonical name or alias.
3. Reject an exact accepted name belonging only to another player in the quiz.
4. For approximate matching, measure against each normalized accepted form: up to four letters allows zero edits; five to eight allows one; nine or more allows two. An adjacent transposition counts as one edit.
5. Approximate guesses need at least four normalized letters. Reject truncated prefixes of an accepted form and guesses outside its length/edit allowance.

The allowance uses the length of the accepted form being compared. A full name and its surname alias can therefore have different allowances. Arbitrary first names are not accepted unless explicitly listed as an alias.

Current limitation: normalization retains ASCII letters after accent decomposition. Support for other scripts and letters that do not decompose needs explicit work and tests as teams are added. Decide the policy for shared surname aliases before publishing a lineup where they are ambiguous.

## Acceptance cases

| Case | Expected result |
| --- | --- |
| Eleven correct answers | Finish at 11/11; zero missed and zero unattempted. |
| One correct answer followed by three wrong answers at different positions | Finish at 1/11; three missed and seven unattempted. |
| Ten correct answers and one wrong answer | Finish at 10/11; one missed and zero unattempted, even with mistakes remaining. |
| Submit a correct name after that position was missed | Keep it missed; score and mistake count stay unchanged. |
| Enter a normalized exact surname/full name or an allowed typo | Reveal only the selected player and preserve the mistake allowance. |
| Submit a blank, another player's name, or an incomplete fragment | Blank has no effect; a valid non-empty wrong guess consumes one mistake and locks the selected position. |
| Restart or play again | Return to eleven hidden names, zero points and three available mistakes. |

Automated coverage begins in [quiz.test.ts](../../starting-xi/src/game/quiz.test.ts). Milestone 1 adds browser coverage for the complete user flow.

## Usability

- Support mouse, touch and keyboard selection, labelled input, visible focus and announced answer/result feedback.
- Keep clues readable and player markers selectable on desktop and mobile. Selecting a shirt on mobile should bring answer entry into view.
- Keep the rules available during play and distinguish correct/missed states with more than color alone.
- Hints, timed modes, multiplayer, accounts and saved scores are future product choices. The [plan](../../PROJECT_PLAN.md) defines when they are considered.
