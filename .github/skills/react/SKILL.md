---
name: React
description: This skill should be used when writing new React components, designing component APIs, applying SOLID principles to React code, writing TypeScript for React, writing custom hooks, writing React tests, implementing error handling patterns, optimizing React performance, or preparing code for React 19 compatibility. It provides universal React best practices applicable to any repository in the workspace.
---

# React

## Overview

Universal React best practices for writing clean, maintainable, and performant components with TypeScript. This skill applies to **any repository** in the workspace — it is not tied to a specific codebase or migration effort.

## When to Use This Skill

- Writing new React components in any repository
- Designing component APIs and prop interfaces
- Applying SOLID principles to React architecture
- Writing TypeScript types for React components, hooks, and events
- Optimizing React performance (memoization, code splitting, virtualization)
- Preparing code for React 19 compatibility
- Reviewing or refactoring existing React code for quality
- Structuring hooks, services, and module boundaries
- Writing custom hooks or reviewing hook patterns
- Writing or reviewing React component and hook tests
- Implementing error handling (Error Boundaries, async error states)
- Organizing component file and folder structure

## Quick Start

1\. Follow component design guidance in `references/solid-react.md`.
2\. Use `references/hooks-patterns.md` for focused hooks and effect cleanup.
3\. Read `references/performance-guide.md` before optimizing; profile first.
4\. Use `references/testing-guide.md` for this repository's Vitest and Playwright setup.
5\. Use `../accessibility/SKILL.md` when changing interactive or informational UI.
6\. Use `../css-modules/SKILL.md` for component structure and styles in Starting XI.

## Core Principles

### Component Design

- One component, one responsibility. If a component exceeds ~150 lines or mixes concerns, split it.
- Extract data fetching into hooks (`useProducts`), filtering into hooks (`useFilter`), and API calls into service modules.
- Extract non-rendering logic (formatting, filtering, validation, mapping) into a co-located `ComponentName.utils.ts` file. Use dependency injection — pass dependencies as function parameters instead of importing them directly. This keeps functions pure, testable in isolation, and the component file focused on rendering.
- Keep components composable: prefer `children` and render props over deep conditional trees.
- Use compound components for complex UI (e.g., `<Dropdown>`, `<Dropdown.Item>`).

### Props API

- Components should not receive props they do not use. Pass only what the component needs.
- Extend native HTML attributes when wrapping DOM elements (`extends React.InputHTMLAttributes<HTMLInputElement>`).
- Use default parameters instead of `defaultProps`.
- Depend on abstractions (callbacks, services) not concrete implementations (direct fetch/axios calls).

### Custom Hooks

- Name custom hooks with `use` prefix: `useProducts`, `useDebounce`, `useLocalStorage`.
- Return objects for hooks with multiple values (`{ data, error, isLoading }`) — easier to destructure selectively than arrays.
- Return tuples (`[value, setValue]`) only for simple state-like hooks with exactly 2 values.
- Keep hooks focused on a single concern. Compose smaller hooks into larger ones.
- Accept configuration via an options object parameter for hooks with multiple settings.
- Handle cleanup in `useEffect` return functions — cancel subscriptions, abort fetches, clear timers.
- For detailed patterns, read `references/hooks-patterns.md`.

### TypeScript

- Follow the repository's existing type conventions; use explicit props and avoid broad or unused component APIs.
- Avoid `React.FC` — use explicit function signatures.
- Avoid `any` — use `unknown` with type narrowing.
- Type function parameters and return values explicitly.
- Use discriminated unions for state machines and async states.

### Performance

- Profile before optimizing. Do not prematurely add `useMemo`, `useCallback`, or `React.memo`.
- Use `React.memo` for pure presentational leaf components with stable props.
- Use `useMemo` for expensive derived data (filtering, sorting, complex objects).
- Use `useCallback` for callbacks passed to memoized children.
- Use `React.lazy` and dynamic `import()` for large, rarely-used components when profiling shows a bundle or loading benefit.
- Virtualize long lists (>100 items).

### Error Handling

- Use Error Boundaries to catch render-time errors and prevent full-page crashes.
- Wrap logical UI sections in separate Error Boundaries — not one boundary around the entire app.
- Provide meaningful fallback UIs with recovery actions (retry button, navigation link) — not blank screens.
- Error Boundaries only catch errors during rendering, lifecycle methods, and constructors. For async errors in event handlers or hooks, use local error state.
- Combine Error Boundaries with Suspense for declarative loading + error states.

### React 19 Readiness

Write code compatible with both React 18 and React 19. Avoid these deprecated patterns:

| Deprecated                                         | Use Instead                    |
| -------------------------------------------------- | ------------------------------ |
| `defaultProps` on function components              | Default parameters             |
| `propTypes`                                        | TypeScript interfaces          |
| String refs (`ref="myRef"`)                        | `useRef` or callback refs      |
| Legacy context (`contextTypes`, `getChildContext`) | `createContext` + `useContext` |
| `React.FC`                                         | Explicit function signatures   |
| Spreading `key` in JSX                             | `key` prop directly on element |

### Testing

- Test behavior, not implementation. Assert on what the user sees and interacts with.
- Prefer accessible role and label queries. The current browser suite uses Playwright locators such as `getByRole` and `getByLabel`.
- Name each test `it('should ...')` so the expected behavior reads as a sentence.
- Put every unit test beside the module it covers. For a component, use `ComponentName.test.tsx` in the same component directory as `ComponentName.tsx`; keep pure helper tests there too. Keep only cross-component browser flows in `starting-xi/e2e/`.
- Render React components with React Testing Library in Vitest and JSDOM. Mark component test files with `// @vitest-environment jsdom`; pure logic tests can keep Vitest's default Node environment.
- Test one or two key user-visible behaviors per component, such as accessible names, callbacks, form submission, or dialog dismissal. Use Playwright for complete user journeys rather than duplicating them in component tests.
- Use React Testing Library and `user-event` for isolated component behavior that isn't already covered cleanly by Playwright.
- Mock external dependencies (API calls, timers) deterministically. Do not mock internal component state or hooks.
- Prefer explicit assertions over snapshots for behavioral tests. Use snapshots only for stable, purely presentational components.
- Co-locate unit tests with the module under test. Keep browser end-to-end tests in the application's `e2e/` directory.
- For detailed patterns, read `references/testing-guide.md`.

## File & Folder Conventions

- Give each React component its own feature-named directory with a PascalCase component file, a colocated CSS Module, and an `index.ts` public export. For example: `components/modal/Modal.tsx`, `Modal.module.css`, and `index.ts`.
- Co-locate related unit tests, styles, and types with their source. Keep browser end-to-end tests in `starting-xi/e2e/`.
- Name component unit tests `ComponentName.test.tsx` and place them in the same directory as the component. Name test cases `it('should ...')`.
- Keep global CSS limited to resets, document defaults, and design tokens. Use CSS Modules for component styles; don't add Tailwind or another styling dependency without a clear project need.
- Extract component helper functions into `ComponentName.utils.ts` (e.g., `Header.utils.ts`, `ProductCard.utils.ts`). Test them via `ComponentName.utils.test.ts`.
- Name hook files in camelCase matching the hook name: `useProducts.ts`, `useProducts.test.ts`.
- Name utility/helper files in camelCase: `formatPrice.ts`, `formatPrice.test.ts`.
- Use `index.ts` barrel exports for the public API of a component directory — avoid deep barrel re-exports that create circular dependencies.
- Keep directory nesting shallow. Prefer flat structures within feature directories.
- **Local `utils/` folder**: When a component directory contains standalone helper/utility files (not `ComponentName.utils.ts` co-located helpers, but shared or domain-specific helpers like `sportDataHelpers.ts`, `onboardingHelper.ts`), move them into a `utils/` subfolder within that directory. Update all import paths accordingly. This keeps the component directory focused on components and hooks while grouping pure logic separately. Example: `src/components/tabs/sportDataHelpers.ts` → `src/components/tabs/utils/sportDataHelpers.ts`.

## Avoid

- **`React.FC`** — does not infer children correctly, discourages explicit signatures.
- **`defaultProps`** on function components — deprecated in React 19.
- **`propTypes`** — use TypeScript instead.
- **Over-abstracting** — do not create indirection without measurable benefit.
- **Premature memoization** — `useMemo`/`useCallback`/`React.memo` without profiling evidence.
- **Monolithic components** — split when a component has multiple unrelated concerns or exceeds ~150 lines.
- **Passing full objects** when a child only needs one field — violates Interface Segregation.
- **Direct API calls** inside presentational components — extract to hooks or services.
- **Inlining complex logic** in component bodies — extract to `ComponentName.utils.ts` with injected dependencies for isolated testing.
- **Hooks with multiple concerns** — split into focused, composable hooks.
- **Testing implementation details** — test what the user sees, not internal state or hook internals.
- **Catching errors only at the top level** — use granular Error Boundaries around independent UI sections.

## Verification in Starting XI

After changing code, run the repository's actual scripts from `starting-xi/` and fix failures before proceeding:

1\. **Type checking**: `npm run typecheck`.
2\. **Lint and formatting**: `npm run lint` and `npm run format:check` (or `npx prettier --check <changed-files>` for a focused check).
3\. **Unit tests**: `npm test` runs Vitest.
4\. **Browser behavior**: `npm run test:e2e` for user-facing UI changes; it runs desktop and mobile Chromium flows.

Pure domain tests run in Vitest's Node environment; React component tests use the co-located Vitest plus JSDOM setup and React Testing Library. Keep full quiz flows in Playwright unless an isolated component behavior needs closer coverage.

## Reference Files

| Reference                         | Contents                                                           |
| --------------------------------- | ------------------------------------------------------------------ |
| `references/solid-react.md`       | SOLID principles adapted for React with component examples.        |
| `references/performance-guide.md` | Profiling, memoization, code splitting and virtualization.         |
| `references/hooks-patterns.md`    | Focused hooks, cleanup, dependency management and common recipes.  |
| `references/testing-guide.md`     | Behavior-first Vitest and Playwright guidance for this repository. |

## Related Skills

| Skill           | Use For                                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| `accessibility` | Starting XI semantics, keyboard support, focus, live feedback and responsive controls (`../accessibility/SKILL.md`). |
