# as const & const Type Params

When TypeScript infers the type of a value, it often *widens* it: `'GET'` becomes `string`, `[1, 2, 3]` becomes `number[]`. Sometimes you need the narrow, literal type — and TypeScript gives you two tools for this: the `as const` assertion and (TypeScript 5.0+) `const` type parameters.

## Widening recap

```ts playground
// Without as const — everything widens:
const config = {
  method: 'GET',       // inferred: string
  retries: 3,          // inferred: number
  flags: ['a', 'b'],   // inferred: string[]
}

// With as const — every leaf stays literal and readonly:
const configConst = {
  method: 'GET',       // inferred: 'GET'
  retries: 3,          // inferred: 3
  flags: ['a', 'b'],   // inferred: readonly ['a', 'b']
} as const

// Hover both to see the difference
console.log(config.method, configConst.method)
```

`as const` applies recursively: every string, number, boolean, and array literal in the object gets its narrowest type, and all properties become `readonly`.

## Deriving unions from const values

One of the most powerful patterns: define a tuple of values with `as const`, then derive a union from it:

```ts playground
const ROUTES = ['/home', '/about', '/contact'] as const
type Route = typeof ROUTES[number]
// '/home' | '/about' | '/contact'

const ROLES = ['admin', 'editor', 'viewer'] as const
type Role = typeof ROLES[number]
// 'admin' | 'editor' | 'viewer'

function navigate(r: Route) {
  console.log(`Navigating to ${r}`)
}

navigate('/about')      // ✅
// navigate('/login')   // ❌ uncomment to see error

console.log('union derived from a const array — single source of truth')
```

This pattern is the preferred alternative to enums: the runtime values and the type are both derived from the same source.

## The "pass a literal array" inference problem

Before TypeScript 5.0, if you passed a literal array to a generic function, it would widen:

```ts playground
function firstElement<T>(arr: T[]): T {
  return arr[0]
}

// Without as const, arr is inferred as string[], T = string
const r1 = firstElement(['a', 'b', 'c'])
// r1 is string — we lost 'a' | 'b' | 'c'

// With as const assertion at the call site:
const r2 = firstElement(['a', 'b', 'c'] as const)
// r2 is 'a' | 'b' | 'c' — still wide because T[] is still T[]

// Best fix pre-TS5: pass readonly tuples
function firstElementNarrow<T extends readonly string[]>(arr: T): T[0] {
  return arr[0]
}
const r3 = firstElementNarrow(['a', 'b', 'c'] as const)

console.log(r3)
```

## const type parameters (TypeScript 5.0)

TypeScript 5.0 added `const` on type parameters — it tells the compiler to infer the *narrowest* possible type for that parameter, as if `as const` were applied automatically at every call site:

```ts playground
// TS 5.0+: <const T> infers the narrowest type
function identity<const T>(value: T): T {
  return value
}

const r1 = identity(['a', 'b', 'c'])
// T is inferred as readonly ['a', 'b', 'c'] — no as const needed!

const r2 = identity({ method: 'GET', retry: 3 })
// T is { method: 'GET'; retry: 3 } — literals preserved

console.log(r1, r2)
```

This is especially useful in library authors' functions that create configuration or route tables — callers get precise types without needing to sprinkle `as const` everywhere.

## satisfies + as const combo

The two operators complement each other: `as const` narrows, `satisfies` validates. Combined:

```ts playground
const palette = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
  danger:    '#ef4444',
} as const satisfies Record<string, `#${string}`>

// palette.primary is '#3b82f6' (literal) — not widened to string
// And TypeScript verified every value matches `#${string}` at definition time

console.log(palette.primary)  // '#3b82f6'
```

(The `satisfies` operator is covered in depth in the next lesson.)

## Where you'll see this in real apps

- **Route tables** — `const ROUTES = { home: '/', about: '/about' } as const` with `typeof ROUTES[keyof typeof ROUTES]` to derive the union of valid paths.
- **Redux action types** — `const ActionTypes = ['increment', 'decrement'] as const` → `type ActionType = typeof ActionTypes[number]`.
- **Config objects** — library authors use `<const T extends Config>` so callers don't need `as const` for precise discriminated union types.
- **Design tokens** — `const theme = { spacing: [4, 8, 16, 32] as const }` → `type Spacing = typeof theme.spacing[number]` gives `4 | 8 | 16 | 32`.
- **Enum replacement** — the `as const` + `typeof X[number]` pattern is the modern, tree-shakeable alternative to TypeScript enums.

## Recap

- `as const` freezes every leaf of an object or array to its narrowest literal type and marks everything `readonly`.
- `typeof X[number]` on a const-asserted tuple derives a union of its elements — the preferred enum alternative.
- Without `as const` or `<const T>`, TypeScript widens literals to `string`, `number`, etc.
- `<const T>` on a type parameter (TS 5.0) automatically infers the narrowest type at every call site.
- Combine `as const` with `satisfies` to get both literal narrowing *and* shape validation.
