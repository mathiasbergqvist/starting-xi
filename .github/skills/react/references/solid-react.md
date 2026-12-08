SOLID React Guidelines

This document defines how the Web Guild applies the SOLID principles in
React and TypeScript projects.

These guidelines are used by the React skill to:

- Evaluate existing components
- Suggest refactors
- Generate new code
- Promote clean, maintainable, testable React architecture

The goal is not theoretical purity. The goal is readable, maintainable, scalable React code.

## Table of Contents

- [Core Philosophy](~#core-philosophy~)
- [Single Responsibility Principle (SRP)](~#s----single-responsibility-principle-srp~)
- [Open/Closed Principle (OCP)](~#o----openclosed-principle-ocp~)
- [Liskov Substitution Principle (LSP)](~#l----liskov-substitution-principle-lsp~)
- [Interface Segregation Principle (ISP)](~#i----interface-segregation-principle-isp~)
- [Dependency Inversion Principle (DIP)](~#d----dependency-inversion-principle-dip~)
- [TypeScript Recommendation](~#typescript-recommendation~)
- [Architectural Conventions](~#architectural-conventions~)
- [Pragmatism Rule](~#pragmatism-rule~)

---

# Core Philosophy

A SOLID React component should be:

- Readable
- Maintainable
- Easy to test
- Bug-resistant

React is compositional, not classical OOP. Therefore, SOLID principles are adapted to:

- Components
- Hooks
- Props
- Services
- Module boundaries

---

# S --- Single Responsibility Principle (SRP)

A component, hook, or module should have one reason to change.

## In React

Every component should do one thing.

## Violations

- Component fetches data, manages state, validates input, and renders UI
- Large JSX with repeated structures
- Business logic mixed with presentation
- Manual validation logic inside UI components
- API calls directly inside presentational components

## Preferred Patterns

- Extract fetching into hooks (`useProducts`)
- Extract filtering/logic into hooks (`useRateFilter`)
- Extract API calls into service modules
- Extract repeated UI into smaller components (`InputField`)
- Use form libraries instead of manual validation when complexity grows

## Refactor Pattern

Before:

```tsx
export function Products() {
  // fetching + filtering + rendering
}
```

After:

```tsx
// hooks/useProducts.ts
export function useProducts() {
  // fetching logic, state, caching, etc.
  return { products: [] };
}

// hooks/useRateFilter.ts
export function useRateFilter() {
  // filtering logic, handlers, derived state
  return { filterRate: () => {}, handleRating: () => {} };
}

// components/Products.tsx
import { useProducts } from '../hooks/useProducts';
import { useRateFilter } from '../hooks/useRateFilter';
import { Product } from './Product';
import { Filter } from './Filter';

export function Products() {
  const { products } = useProducts();
  const { filterRate, handleRating } = useRateFilter();

  return (
    <>
      <Filter onChange={filterRate} />
      {products.map((product) => (
        <Product key={product.id} product={product} onRate={handleRating} />
      ))}
    </>
  );
}
```

## Heuristic

If a component:

- Exceeds \~150 lines
- Contains multiple unrelated concerns
- Has duplicated JSX blocks

Then split it.

---

# O --- Open/Closed Principle (OCP)

Components should be open for extension, closed for modification.

## Violations

- Role-based conditional rendering inside component
- Hardcoded UI branches
- Adding new prop values requires editing component internals

Example (bad):

```tsx
if (role === 'forward') renderIconA();
if (role === 'back') renderIconB();
```

Preferred pattern:

```tsx
<Button icon={<ArrowRight />} text="Go home" />
```

For complex components, prefer compound pattern:

```tsx
<Dropdown>
  <Dropdown.Button />
  <Dropdown.List>
    <Dropdown.Item />
  </Dropdown.List>
</Dropdown>
```

---

# L --- Liskov Substitution Principle (LSP)

Wrapped components should remain substitutable for their base type.

## Violations

- Not extending native HTML attributes
- Renaming standard props
- Restricting base element behavior unnecessarily

Preferred pattern:

```tsx
interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {}
```

Pass through `...restProps` to preserve base behavior.

---

# I --- Interface Segregation Principle (ISP)

Components should not depend on props they do not use.

## Violations

- Passing full domain objects to children when only one field is needed
- Monolithic prop interfaces
- Conditional rendering based on unrelated prop sets

Preferred pattern:

```tsx
<Thumbnail imageUrl={product.image} />
```

---

# D --- Dependency Inversion Principle (DIP)

Depend on abstractions, not concrete implementations.

## Violations

- Direct axios/fetch calls inside UI components
- Hardcoded API endpoints in components

Preferred pattern:

```tsx
<LoginForm onSubmit={handleLogin} />
```

Or:

```tsx
<FeedbackForm feedbackService={feedbackService} />
```

---

# TypeScript Recommendation

- Use explicit prop interfaces
- Avoid prefixed "I" for interfaces
- Extend native element types when wrapping
- Type service abstractions clearly

---

# Architectural Conventions

Recommended structure:

- components/
- hooks/
- services/
- pages/
- utils/
- types/

Keep services isolated. Keep hooks reusable.
Keep components composable.

---

# Pragmatism Rule

SOLID is a guideline, not a religion.

Do not:

- Over-abstract prematurely
- Introduce indirection without benefit
- Sacrifice readability for theoretical purity

Prefer:

- Small improvements\
- Localized refactors\
- Clear intent

---

# Summary

SOLID React promotes:

- Smaller components\
- Clear boundaries\
- Explicit dependencies\
- Composable APIs\
- Testable logic\
- Reduced coupling\
- Sustainable scaling

This is the Web Guild standard.
