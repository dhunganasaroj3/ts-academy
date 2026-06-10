# Objects, Optional & Readonly

In JavaScript an object is just a bag of properties with no guarantees. TypeScript lets you define the exact shape — which properties exist, which are optional, and which can never be changed after initialization.

## Object type literals

The simplest way to type an object is an inline literal:

```ts playground
function printUser(user: { id: number; name: string; email: string }) {
  console.log(`${user.id}: ${user.name} <${user.email}>`)
}

printUser({ id: 1, name: 'Alice', email: 'a@example.com' })
// printUser({ id: 1, name: 'Alice' })  // ❌ missing email — uncomment to see
```

For shapes you use more than once, pull them into a named `interface` or `type` (see the previous lesson).

## Optional properties with `?`

Append `?` to a property name to make it optional. TypeScript widens its type to `T | undefined`:

```ts playground
interface BlogPost {
  id: number
  title: string
  subtitle?: string    // string | undefined
  publishedAt?: Date   // Date | undefined
}

const draft: BlogPost = { id: 1, title: 'Hello TS' }  // subtitle/publishedAt omitted — ✅

// Safely access the optional:
function renderPost(p: BlogPost) {
  const sub = p.subtitle ?? 'No subtitle'
  console.log(p.title, '|', sub)
}

renderPost(draft)
```

**`?` vs `| undefined`** — they look similar but have one difference: a property typed `subtitle?: string` can be *absent* from the object; a property typed `subtitle: string | undefined` must be present (even if the value is `undefined`). In practice you almost always want `?`.

## `readonly` properties

`readonly` prevents reassignment after the object is created:

```ts playground
interface Config {
  readonly apiUrl: string
  readonly maxRetries: number
  timeout: number    // mutable
}

const cfg: Config = { apiUrl: 'https://api.example.com', maxRetries: 3, timeout: 5000 }

cfg.timeout = 10000  // ✅ mutable
// cfg.apiUrl = 'https://evil.com'  // ❌ cannot assign to readonly — uncomment to verify

console.log(cfg.apiUrl, cfg.timeout)
```

`readonly` is a compile-time guard only — it does not freeze the object at runtime. For deep immutability at runtime, use `Object.freeze()`.

## Index signatures

When you don't know the exact property names in advance, use an index signature:

```ts playground
interface StringMap {
  [key: string]: string
}

const headers: StringMap = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer token123',
}

// Any string key is allowed:
headers['X-Custom'] = 'value'
console.log(headers['Content-Type'])
```

**The danger with index signatures:** they make every property access return `T` (not `T | undefined`), even for keys that don't exist. Access `headers['nonExistent']` and TypeScript says `string`, not `string | undefined`. Use them when the set of keys truly is open-ended; for known sets, use a mapped type or optional properties instead.

## Nested objects

Object types compose naturally:

```ts playground
interface Address {
  street: string
  city: string
  country: string
}

interface User {
  id: number
  name: string
  address: Address
  settings?: {
    theme: 'light' | 'dark'
    notifications: boolean
  }
}

const user: User = {
  id: 1,
  name: 'Alice',
  address: { street: '1 Main St', city: 'NYC', country: 'US' },
}

// Access nested optional safely:
const theme = user.settings?.theme ?? 'light'
console.log(user.address.city, theme)
```

## Where you'll see this in real apps

- **API payloads** — backend responses often have many optional fields; modeling them with `?` makes `undefined` explicit and safe so you use `?.` everywhere it's needed.
- **Immutable config** — server configs, theme tokens, and environment objects use `readonly` so you know they won't be mutated after startup.
- **Partial updates (PATCH)** — a REST PATCH body is often `Partial<User>` — all fields optional — which TypeScript's utility types build on object type literal semantics.
- **HTTP headers** — `{ [key: string]: string }` is the standard type for open-ended header maps in fetch wrappers and Express typings.
- **Nested form state** — a checkout form might have `address: { street?: string; city?: string }` with every field optional until the user submits.

## Recap

- Object type literals describe the exact shape; named `interface`/`type` reuses them.
- `?` makes a property optional (can be absent); `| undefined` means present but possibly `undefined`.
- `readonly` prevents post-construction reassignment at compile time.
- Index signatures (`[key: string]: T`) allow open-ended keys but lose per-key type safety — use them carefully.
- Nested objects compose naturally; use optional chaining `?.` to access deep optional paths safely.
