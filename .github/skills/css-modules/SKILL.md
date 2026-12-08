---
name: CSS Modules
description: Use when structuring React components or styling UI in Starting XI. Covers component-local CSS Modules, feature directories, responsive rules, and the small global stylesheet boundary.
---

# CSS Modules in Starting XI

## Use this skill when

- Adding or refactoring a React component in `starting-xi/src/`.
- Moving styles out of a global stylesheet or reviewing style ownership.
- Adding responsive states, component variants, or shared visual primitives.

## Component structure

Give each component a feature-named directory. Keep its component, CSS Module, and public export together:

```text
src/components/modal/
  Modal.tsx
  Modal.module.css
  index.ts
```

The `index.ts` barrel exports the component's public API. Consumers import from the directory, for example `import { Modal } from '../modal'`. Keep pure component helpers and their tests in that directory too.

Import the CSS Module from its component file and use its class map for every component class. Vite supports CSS Modules directly; do not add Tailwind, Sass, or another styling dependency for this pattern.

## Style ownership

- Put a component's layout, colors, typography, states, and responsive media queries in its colocated `Component.module.css`.
- Keep `src/styles/global.css` small: design tokens, document defaults, resets, focus-visible defaults, and reduced-motion behavior belong there.
- Use `src/styles/shared.module.css` only for genuine shared primitives such as page width, button variants, and visually hidden text. Import it where needed.
- Avoid selectors that reach into another component's private markup. Pass a modifier class or a narrowly scoped `className` prop when a parent needs to control a child state.
- Prefer semantic class names and explicit variants over styling by DOM position, IDs, or broad element selectors.
- Keep responsive rules beside the component whose layout changes.

## Refactoring existing styles

Move existing declarations without changing product behavior or visual design. Preserve breakpoints, focus states, reduced-motion behavior, and mobile layouts. When moving a cross-component selector, identify the component that owns the state and make the relationship explicit with a prop or modifier class. Remove obsolete global rules after all consumers use their modules.

## Verification

After style or component changes, run the Starting XI checks from `starting-xi/`:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run format:check`
4. `npm test`
5. `npm run test:e2e` for user-facing UI changes
6. `npm run build`
