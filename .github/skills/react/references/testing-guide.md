# React Testing in Starting XI

## Principles

- Test user-visible behavior rather than component structure, state variables, or hook calls.
- Prefer accessible controls and content in assertions: Playwright role and label locators first.
- Keep tests deterministic and use the bundled lineup fixture; do not make test success depend on network services.
- Preserve the quiz's pure logic tests separately from browser interaction tests.

## Current test setup

- `npm test` runs Vitest tests in `starting-xi/src/`. Keep unit tests next to the module they cover, such as `src/game/quiz.test.ts` or `src/components/modal/Modal.test.tsx`.
- `npm run test:e2e` runs Playwright tests from `starting-xi/e2e/` in desktop and mobile Chromium projects.
- Name unit cases `it('should ...')` to state the behavior under test.
- Put `ComponentName.test.tsx` in the component's directory beside `ComponentName.tsx`. Keep pure helper tests beside their helper. Reserve `e2e/` for flows across the app.
- Vitest runs pure logic tests in Node by default. Mark component test files with `// @vitest-environment jsdom` so they get a DOM without changing the environment for every test.
- Use `@testing-library/react` and `@testing-library/user-event` for isolated component behaviors such as dialog naming, close actions, keyboard events, and focus. These are installed dev dependencies. Do not duplicate full quiz flows that Playwright already covers.

## Browser test style

Use the accessibility tree and user actions:

```ts
await page.getByRole("button", { name: "Play this team" }).click();
await page.getByRole("button", { name: /Striker, number 30/ }).click();
await page.getByLabel("Who is this player?").fill("Sesko");
await page.getByRole("button", { name: "Submit guess" }).click();
await expect(
  page.getByRole("button", { name: /Benjamin Šeško, correct/ }),
).toBeVisible();
```

Assert the visible score, status, revealed name, or focus outcome. Avoid asserting class names or internal reducer state. Include a mobile viewport when the change affects touch layout, scrolling, or focus.

## Component test style

Co-locate component and utility tests with their source. Assert user-visible roles, accessible names, and callbacks rather than class names or hook state. Use Vitest's `vi.fn()` mocks. Avoid snapshots and implementation-detail assertions.

## Verification after React changes

Run from `starting-xi/`:

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run test:e2e
```

For a focused pass, lint/format the changed files and run the relevant unit or browser test; run the full commands before finishing the refactor.
