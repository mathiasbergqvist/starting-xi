# Copilot code review guidance

Use the repository's `AGENTS.md` and the relevant specifications in `docs/specs/` as the source of truth. Review only issues introduced by the pull request, and prioritize actionable bugs, security problems, accessibility regressions, and broken user-visible behavior. Avoid speculative concerns, stylistic preferences already enforced by linting, and comments without a clear impact.

Pay particular attention to these project invariants:

- A round has 13 targets: 11 players, the manager, and the stadium. Each correct target is worth one point, and three mistakes end the round.
- Keep full answer records in server-only code. Client Components may receive public clue data, but must not receive canonical answers before they are revealed. Guess checking and answer reveal belong in server routes.
- The current quiz is casual play. Client-owned round state and scores are not authoritative for competition; do not treat them as leaderboard-ready.
- Preserve accessible names, keyboard operation, focus behavior, live feedback, and mobile usability when reviewing UI changes. Follow the accessibility skill at `.github/skills/accessibility/SKILL.md`.
- Keep component styles in colocated CSS Modules and component tests beside their component. Follow `.github/skills/css-modules/SKILL.md` and `.github/skills/react/SKILL.md`.

For behavior changes, check whether focused tests cover the changed rule or interaction. Report findings with a concise explanation of the user impact and a specific file/line reference. Do not request tests for unrelated behavior or repeat failures already covered by the configured quality workflow.
