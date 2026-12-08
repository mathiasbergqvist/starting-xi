---
name: accessibility
description: Use when designing, reviewing, or refactoring web UI semantics, keyboard support, focus behavior, live feedback, dialogs, or responsive controls in Starting XI.
---

# Accessibility for Starting XI

Use this skill when changing React components, form controls, dialogs, player markers, game status, or responsive behavior. Preserve the existing visual design while keeping the quiz usable with keyboard, touch, and assistive technology.

## Semantics and names

- Prefer native buttons, links, forms, headings, lists, and `<dialog>` over generic elements with custom roles.
- Give each input a persistent visible label. Use accessible names that describe the control and its clues.
- Keep unrevealed player names out of visible text and accessible names. A marker may announce role, shirt number, nationality, selection, and whether it has been guessed; include the answer only after it is revealed.
- Use `aria-pressed` for selectable player markers and expose round progress with a labelled `progressbar` whose value reflects resolved positions.
- Avoid redundant ARIA when native HTML already provides the needed role or state.

## Keyboard, focus and dialogs

- Every action available by pointer must also work by keyboard. Use native buttons and forms so Enter and Space work as expected.
- Keep a visible focus indicator and a logical tab order. Do not remove outlines without a clear replacement.
- When selecting a shirt on a narrow viewport, move the answer form into view and focus its input without causing an unexpected page jump.
- Use native modal dialog behavior: announce a labelled dialog, keep focus within it, support Escape, provide a visible close action, and return focus naturally when it closes.
- Respect reduced-motion preferences for scrolling and transitions.

## Feedback and visual states

- Announce guess feedback and round completion through a polite live region. Keep visible status text for sighted users as well.
- Do not communicate correct, missed, selected, or unavailable states by color alone; retain text, icons, labels, or shape cues.
- Keep clues readable and controls usable at mobile widths and browser zoom. Check that pitch markers remain individually selectable and do not overlap critical controls.

## Starting XI verification

The repository includes JSX accessibility lint rules and behavior-based Playwright coverage. After changing UI behavior, run from `starting-xi/`:

```sh
npm run lint
npm run typecheck
npm run test:e2e
```

Use Playwright role and label locators. Check keyboard selection and submission, feedback announcements, dialog dismissal, visible focus, and the mobile answer-panel position when the change affects those behaviors. Do not claim an automated accessibility audit unless an axe or equivalent check is actually installed and run.
