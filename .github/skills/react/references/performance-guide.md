Performance Optimization Guide for React

When and how to optimize React components.

## Guiding Principle

**Don't prematurely optimize.** Profile first, then optimize. Memoize expensive derived data with `useMemo` and closures with `useCallback` where profiling shows re-render pressure.

## When to Optimize

### Profile First

Use React DevTools Profiler to identify:

- Components re-rendering frequently
- Components with expensive render logic
- Unnecessary re-renders in child components

```javascript
// Enable profiler in development
import { Profiler } from "react";

const onRenderCallback = (
  id, // Component name
  phase, // "mount" or "update"
  actualDuration, // Time spent rendering
  baseDuration, // Estimated time without memoization
  startTime,
  commitTime,
  interactions,
) => {
  console.log(`${id} ${phase} took ${actualDuration}ms`);
};

<Profiler id="PlayerComponent" onRender={onRenderCallback}>
  <Player />
</Profiler>;
```

### Optimization Candidates

Optimize when:

- Component renders >30ms consistently
- Parent re-renders cause unnecessary child re-renders
- Expensive calculations run on every render
- Large lists render slowly
- User interaction feels sluggish

## React.memo

**Use for:** Pure presentational components that receive stable props

### When to Use

```javascript
// GOOD: Leaf component with simple props
const ListItem = React.memo(({ id, title, onClick }) => {
  return <div onClick={() => onClick(id)}>{title}</div>;
});

// Parent ensures stable onClick
function List({ items }) {
  const handleClick = useCallback((id) => {
    console.log("Clicked:", id);
  }, []);

  return (
    <div>
      {items.map((item) => (
        <ListItem
          key={item.id}
          id={item.id}
          title={item.title}
          onClick={handleClick}
        />
      ))}
    </div>
  );
}
```

### When NOT to Use

```javascript
// BAD: Component with unstable props
const BadExample = React.memo(({ onClick }) => {
  return <button onClick={onClick}>Click</button>;
});

// Parent creates new function every render (defeats memo)
function Parent() {
  return <BadExample onClick={() => console.log("click")} />;
  // Should wrap onClick in useCallback!
}

// BAD: Component that renders differently each time anyway
const AlwaysChanging = React.memo(({ timestamp }) => {
  return <div>{new Date().toISOString()}</div>;
  // timestamp changes every second, memo is useless
});
```

### Custom Comparison

```javascript
// Only re-render if specific props change
const VideoCard = React.memo(
  ({ video, isPlaying }) => {
    return (
      <div>
        <img src={video.thumbnail} alt={video.title} />
        {isPlaying && <PlayingIndicator />}
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    return (
      prevProps.video.id === nextProps.video.id &&
      prevProps.isPlaying === nextProps.isPlaying
    );
  },
);
```

## useMemo

**Use for:** Expensive calculations or derived data

### When to Use

```javascript
// GOOD: Expensive filtering/sorting
function SearchResults({ items, searchQuery }) {
  const filteredItems = useMemo(() => {
    return items
      .filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      .sort((a, b) => a.relevance - b.relevance);
  }, [items, searchQuery]);

  return (
    <div>
      {filteredItems.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
}

// GOOD: Complex derived object
function ProductPage({ product }) {
  const productData = useMemo(
    () => ({
      title: product?.title,
      description: product?.description,
      imageUrl: product?.images?.landscape?.url,
      rating: calculateRating(product?.ratings),
    }),
    [product],
  );

  return <ProductDisplay data={productData} />;
}
```

### When NOT to Use

```javascript
// BAD: Simple calculation (overhead > benefit)
const total = useMemo(() => a + b, [a, b]);
// Just do: const total = a + b;

// BAD: Only used once in render
const text = useMemo(() => `Hello ${name}`, [name]);
// Just do: const text = `Hello ${name}`;

// BAD: Already memoized by framework
const element = useMemo(() => <div>Static</div>, []);
// JSX is already cheap to create
```

## useCallback

**Use for:** Callbacks passed to memoized child components or dependency arrays

### When to Use

```javascript
// GOOD: Callback passed to memoized child
function ParentComponent({ onSave }) {
  const [data, setData] = useState(initialData);

  const handleChange = useCallback((newData) => {
    setData(newData);
  }, []);

  return <MemoizedForm data={data} onChange={handleChange} />;
}

const MemoizedForm = React.memo(({ data, onChange }) => {
  // Won't re-render unless data changes (onChange is stable)
  return <form>{/* form fields */}</form>;
});

// GOOD: Callback in useEffect dependency
function DataFetcher({ id }) {
  const fetchData = useCallback(async () => {
    const response = await fetch(`/api/data/${id}`);
    return response.json();
  }, [id]);

  useEffect(() => {
    fetchData().then(setData);
  }, [fetchData]); // fetchData won't change unless id changes

  return <div>{data}</div>;
}
```

### When NOT to Use

```javascript
// BAD: Callback not passed to children
const onClick = useCallback(() => {
  console.log("clicked");
}, []);
// Overhead for no benefit - just use: () => console.log('clicked')

// BAD: Component not memoized
const NonMemoizedChild = ({ onClick }) => (
  <button onClick={onClick}>Click</button>
);

const Parent = () => {
  const onClick = useCallback(() => {}, []);
  return <NonMemoizedChild onClick={onClick} />;
  // NonMemoizedChild re-renders anyway, useCallback pointless
};
```

## Code Splitting

**Leverage dynamic imports for code splitting**

### Route-Level Splitting

Bundlers and routing frameworks often split code by route. This app is a small single-page Vite client, so keep its current eager route-free setup until profiling identifies a worthwhile split.

### Component-Level Splitting

```tsx
import { lazy, Suspense } from "react";

const Player = lazy(() => import("./components/Player"));

function VideoPage() {
  return (
    <Suspense fallback={<p>Loading player…</p>}>
      <Player videoId="123" />
    </Suspense>
  );
}
```

### Conditional Loading

```tsx
import { lazy, Suspense, useState } from "react";

const EditModal = lazy(() => import("./components/modals/EditModal"));

function VideoCard({ video }) {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      <VideoInfo video={video} />
      <button onClick={() => setEditing(true)}>Edit</button>
      {editing && (
        <Suspense fallback={<p>Loading editor…</p>}>
          <EditModal video={video} onClose={() => setEditing(false)} />
        </Suspense>
      )}
    </div>
  );
}
```

## List Rendering Optimization

### Virtualization for Long Lists

```javascript
// Use react-window or react-virtualized for long lists
import { FixedSizeList } from "react-window";

const VirtualizedList = ({ items }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <ListItem item={items[index]} />
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={80}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
};
```

### Key Optimization

```javascript
// GOOD: Stable key
items.map((item) => <ItemCard key={item.id} item={item} />);

// BAD: Index as key (breaks on reorder/filter)
items.map((item, index) => <ItemCard key={index} item={item} />);

// BAD: Random key (re-renders everything)
items.map((item) => <ItemCard key={Math.random()} item={item} />);
```

## Bundle Size Optimization

### Analyze Bundle

```bash
# Build with bundle analysis
ANALYZE=true npm run build
```

### Tree Shaking

```javascript
// GOOD: Named imports (tree-shakeable)
import { debounce } from "lodash-es";

// BAD: Default import (includes entire library)
import _ from "lodash";
```

## Profiling Workflow

1\. **Identify slow component**

```javascript
// Use React DevTools Profiler
// Record user interaction
// Look for components with high render time
```

2\. **Measure before optimization**

```javascript
console.time("render");
// Component logic
console.timeEnd("render");
```

3\. **Apply optimization** (memo, useMemo, useCallback)

4\. **Measure after optimization** - Verify improvement

5\. **Test in production build** - Dev mode is slower

## Performance Checklist

- [ ] Profile before optimizing (React DevTools)
- [ ] Wrap pure presentational components in React.memo
- [ ] Use useMemo for expensive calculations
- [ ] Use useCallback for callbacks passed to memoized children
- [ ] Implement code splitting for large components
- [ ] Virtualize long lists (>100 items)
- [ ] Use stable keys for list items
- [ ] Optimize bundle size (tree shaking, analyze)
- [ ] Test in production build
- [ ] Monitor bundle size after changes

## Anti-Patterns to Avoid

```javascript
// ❌ Premature optimization
const total = useMemo(() => a + b, [a, b]);

// ❌ Over-memoization
const Component = React.memo(({ children }) => {
  const value = useMemo(() => children, [children]);
  const callback = useCallback(() => {}, []);
  return <div onClick={callback}>{value}</div>;
});

// ❌ Useless memo (children always change)
const Wrapper = React.memo(({ children }) => <div>{children}</div>);

// ✅ Simple and clear
const total = a + b;
const Component = ({ children }) => <div>{children}</div>;
```

## Resources

- React DevTools Profiler: https://react.dev/learn/react-developer-tools
- Web Vitals: https://web.dev/vitals/
