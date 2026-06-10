# Template Literal Types

JavaScript template strings build *values*: `` `on${name}` ``. TypeScript template literal types do the same thing to *types* — and when the interpolated type is a union, the result is **every combination**:

```ts playground
type Entity = 'user' | 'post' | 'comment'
type EventName = `${Entity}:created`
// 'user:created' | 'post:created' | 'comment:created'

declare function track(event: EventName): void

track('post:created')      // ✅ autocompleted
track('post:deleted')      // ❌ hover the error, then fix it

console.log('hover EventName above to see the expanded union')
```

Two unions multiply — this is a cross product:

```ts playground
type Verb = 'created' | 'updated' | 'deleted'
type Entity = 'user' | 'post'
type EventName = `${Entity}:${Verb}`
// 6 combinations: 'user:created' | 'user:updated' | ... | 'post:deleted'

const e: EventName = 'post:updated'
console.log(e)
```

## The intrinsic string helpers

TypeScript ships four compiler-magic helpers for use inside template literal types: `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, `Uncapitalize<S>`.

```ts playground
type Field = 'name' | 'email' | 'age'
type Setter = `set${Capitalize<Field>}`
// 'setName' | 'setEmail' | 'setAge'

const s: Setter = 'setEmail'
console.log(s)
```

## Pattern matching strings with `infer`

Template literals also work in *conditional types* — they can take strings apart, not just build them. This is how libraries parse route params at the type level:

```ts playground
// Extract ':param' segments from a route path.
type ParamsOf<Path extends string> =
  Path extends `${string}:${infer Param}/${infer Rest}`
    ? Param | ParamsOf<`/${Rest}`>
    : Path extends `${string}:${infer Param}`
      ? Param
      : never

type P = ParamsOf<'/users/:userId/posts/:postId'>
// 'userId' | 'postId' — hover P to verify

declare function navigate<Path extends string>(
  path: Path,
  params: Record<ParamsOf<Path>, string>,
): void

navigate('/users/:userId/posts/:postId', {
  userId: '42',
  postId: '7',     // try deleting this line — TS demands every param
})

console.log('type-level string parsing!')
```

Read it like value-level code: "if `Path` matches *anything, then `:`, then a param, then `/`, then a rest* — take the param and recurse on the rest."

## Constraining open-ended strings

A template literal type with a `${string}` hole accepts *any* string matching the pattern — useful for prefixes:

```ts
type CssVar = `--${string}`        // '--accent' ✅, 'accent' ❌
type Route = `/${string}`          // must start with /
type Hex = `#${string}`
```

## Where you'll see this in real apps

- **Typed event systems** — Node's `EventEmitter` wrappers and DOM helper libraries type `on${Capitalize<Event>}` handler names; typo an event name and it fails at compile time.
- **Typed route paths** — React Router (v6.4+ data APIs), tRPC and Hono parse `:params` out of path strings exactly like `ParamsOf` above, so `useParams()` knows your param names.
- **CSS-in-TS** — design tokens typed as `` `--${string}` `` (vanilla-extract, Panda CSS) stop you from writing `var(accent)` instead of `var(--accent)`.
- **SQL / query builders** — Kysely parses `'select id, name from users'`-style strings at the type level to infer result row types.
- **Redux Toolkit** — action types like `` `${SliceName}/${ActionName}` `` are generated with template literal types.

> **Mental model:** template literal types are `Array.map` + string interpolation for unions. Combined with `infer`, they're a regex engine that runs inside the compiler.

## Recap

- `` `${A}:${B}` `` distributes over union members — two unions produce their cross product.
- `Uppercase` / `Lowercase` / `Capitalize` / `Uncapitalize` transform string types.
- With `infer` inside a conditional type, template literals *parse* strings (routes, queries, event names).
- `${string}` holes constrain string shape: `--${string}`, `/${string}`.
