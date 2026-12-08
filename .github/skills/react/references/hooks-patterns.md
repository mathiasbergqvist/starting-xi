Custom Hook Patterns

## Naming Conventions

- Always prefix with `use`: `useProducts`, `useDebounce`, `useMediaQuery`.
- Name should describe what the hook provides, not how it works internally.
- For hooks wrapping a specific API or service: `useProductApi`, `useAuthService`.

## Return Value Patterns

### Object Return (3+ values)

Use when the hook returns multiple values that consumers may destructure selectively:

```typescript
const useProducts = (categoryId: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    fetchProducts(categoryId)
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  return { products, isLoading, error };
};
```

### Tuple Return (exactly 2 values)

Use for simple state-like hooks mirroring the `useState` shape:

```typescript
const useToggle = (initial = false): [boolean, () => void] => {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle];
};
```

## Options Pattern

Accept a configuration object for hooks with multiple settings:

```typescript
type UseDebounceOptions = {
  delay?: number;
  leading?: boolean;
};

const useDebounce = <T>(value: T, options: UseDebounceOptions = {}): T => {
  const { delay = 300, leading = false } = options;
  const [debounced, setDebounced] = useState(leading ? value : undefined);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced as T;
};
```

## Composition

Build complex hooks from simpler, focused hooks:

```typescript
const usePaginatedProducts = (categoryId: string) => {
  const { products, isLoading, error } = useProducts(categoryId);
  const { page, nextPage, prevPage } = usePagination();

  const paginatedProducts = useMemo(
    () => products.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
    [products, page],
  );

  return {
    products: paginatedProducts,
    isLoading,
    error,
    page,
    nextPage,
    prevPage,
  };
};
```

## Cleanup Patterns

Always clean up side effects to prevent memory leaks and stale updates:

### AbortController for Fetch

```typescript
const useApi = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then(setData)
      .catch((err) => {
        if (err.name !== 'AbortError') throw err;
      });

    return () => controller.abort();
  }, [url]);

  return data;
};
```

### Timer Cleanup

```typescript
const useInterval = (callback: () => void, delay: number | null) => {
  const savedCallback = useRef(callback);
  savedCallback.current = callback;

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
};
```

## Dependency Management

- List all values used inside `useEffect`/`useMemo`/`useCallback` in dependency arrays.
- Use `useRef` for values that should not trigger re-runs (previous values, latest callback references).
- Never suppress the `exhaustive-deps` lint rule without a clear documented reason.

### Stable Callback Ref Pattern

When you need a callback that always reflects the latest closure but has a stable reference:

```typescript
const useStableCallback = <T extends (...args: never[]) => unknown>(
  fn: T,
): T => {
  const ref = useRef(fn);
  ref.current = fn;
  return useCallback((...args: Parameters<T>) => ref.current(...args), []) as T;
};
```

## Error Handling in Hooks

Use discriminated unions for async state to make error handling explicit:

```typescript
type AsyncState<T> =
  | { status: 'idle'; data: null; error: null }
  | { status: 'loading'; data: null; error: null }
  | { status: 'success'; data: T; error: null }
  | { status: 'error'; data: null; error: Error };

const useAsync = <T>(
  asyncFn: () => Promise<T>,
  deps: readonly unknown[],
): AsyncState<T> => {
  const [state, setState] = useState<AsyncState<T>>({
    status: 'idle',
    data: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', data: null, error: null });

    asyncFn()
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', data: null, error });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
};
```

## Common Recipes

### useLocalStorage

```typescript
const useLocalStorage = <T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] => {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        window.localStorage.setItem(key, JSON.stringify(next));
        return next;
      });
    },
    [key],
  );

  return [stored, setValue];
};
```

### useMediaQuery

```typescript
const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
};
```

### useOnClickOutside

```typescript
const useOnClickOutside = (
  ref: RefObject<HTMLElement | null>,
  handler: (event: MouseEvent | TouchEvent) => void,
) => {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
};
```
