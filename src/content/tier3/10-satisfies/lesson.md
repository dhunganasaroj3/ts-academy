# The satisfies Operator

TypeScript has always had two ways to associate a value with a type: **annotation** (`: Type`) and **assertion** (`as Type`). The `satisfies` operator (TypeScript 4.9) is a third option that fills a gap between them.

## The annotation vs inference dilemma

```ts playground
// Annotation: TypeScript knows the type, but you lose the specific inferred type
const palette: Record<string, string> = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
}
// palette.primary is string — we lost '#3b82f6'
// And we can't do: palette.primary.startsWith('#')  — well, we can, but no literals

// Inference: we keep the literal types, but no validation
const paletteInferred = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
}
// paletteInferred.primary is '#3b82f6' — good!
// But TypeScript won't stop you from adding: invalid: 123 — oops

// satisfies: validate the shape + keep the narrow type
const paletteSatisfied = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
} satisfies Record<string, string>
// paletteSatisfied.primary is '#3b82f6' — narrow type kept ✅
// And: { invalid: 123 } would be an error ✅

console.log(paletteSatisfied.primary.toUpperCase())  // works — it's a string
```

`satisfies` is a validation-only operator: it checks that the value conforms to the type, but the inferred type of the expression remains the *narrow, inferred* type — not the checked type.

## Theme palette — the canonical example

```ts playground
type Color = string | [number, number, number]

const theme = {
  primary:   '#3b82f6',
  secondary: [99, 102, 241],   // RGB tuple
  danger:    '#ef4444',
} satisfies Record<string, Color>

// primary is still string (narrow) — not widened to Color
// secondary is still [number, number, number] — not widened to Color
// So tuple methods work:
const [r, g, b] = theme.secondary
console.log(r, g, b)  // 99 102 241

// And string methods work on primary:
console.log(theme.primary.toUpperCase())  // '#3B82F6'
```

Without `satisfies`, you'd have to cast `theme.secondary as [number, number, number]` everywhere.

## Route map / config example

```ts playground
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
type RouteConfig = { method: HttpMethod; auth: boolean }

const routes = {
  getUser:    { method: 'GET',  auth: true  },
  createPost: { method: 'POST', auth: true  },
  health:     { method: 'GET',  auth: false },
} satisfies Record<string, RouteConfig>

// 'method' on each route is still the literal type ('GET', 'POST')
// not widened to HttpMethod
console.log(routes.getUser.method)    // 'GET' (literal)
console.log(routes.health.auth)       // false (literal boolean)
```

## satisfies + as const combo

They compose: `as const` narrows literals; `satisfies` validates shape. Both together give you full literal preservation *with* shape checking:

```ts playground
const THEME = {
  spacing: [4, 8, 16, 32],
  primary: '#3b82f6',
} as const satisfies {
  spacing: readonly number[]
  primary: `#${string}`
}

// spacing is readonly [4, 8, 16, 32] — literal tuple
// primary is '#3b82f6' — literal
type SpacingUnit = typeof THEME.spacing[number]  // 4 | 8 | 16 | 32

console.log(THEME.primary)  // '#3b82f6'
```

## Where you'll see this in real apps

- **Design token / theme objects** — validate that every token is a valid CSS value string while keeping literal types for type-level lookup.
- **Config objects** — validate that a config object matches a schema while preserving the exact shape (specific enum values, literal numbers) for downstream types.
- **Route maps** — validate every route has `method` and `auth` while keeping literal method types for exhaustive checks.
- **next.config.js / Vite config** — wrapping the default export with `satisfies NextConfig` catches typos in config options without losing narrowing.
- **Redux action creators** — `satisfies ActionCreator<Payload>` validates the creator shape while preserving the literal action type string.

## Recap

- `satisfies` checks that a value conforms to a type **without** widening the inferred type of the expression.
- Annotation (`: T`) forces the type to T and loses the narrow inferred type. `satisfies T` keeps the narrow type.
- Use `satisfies` when you want both: validation (shape checking) and inference (literal types preserved).
- `as const satisfies T` combines both operators: `as const` narrows literals, `satisfies T` validates the shape.
- The operator is a compile-time check only — it has zero runtime cost.
