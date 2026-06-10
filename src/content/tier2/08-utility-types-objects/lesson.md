# Utility Types I — Object Shapers

In JavaScript you'd manually spread objects to create variations: `{ ...user }` for a copy, `Object.fromEntries(...)` to filter keys. TypeScript ships a set of built-in generic types that reshape object types without any runtime code — **at the type level only**. You've likely seen `Partial<T>` in a codebase already. This lesson covers the six object-shaping utility types.

## Partial and Required

`Partial<T>` makes every property optional. `Required<T>` does the opposite.

```ts playground
interface User {
  id: number
  name: string
  email: string
  bio?: string
}

// PATCH endpoint: only the fields you send get updated
function updateUser(id: number, patch: Partial<User>): void {
  console.log('patching user', id, 'with', JSON.stringify(patch))
}

updateUser(1, { name: 'Alice' })           // ✅ only name
updateUser(1, { email: 'a@b.com', bio: 'hi' }) // ✅ subset
// updateUser(1, { unknown: true })        // ❌ unknown key

// Required: the server response guarantees every field is present
type FullUser = Required<User>   // bio is no longer optional

const u: FullUser = { id: 1, name: 'Alice', email: 'a@b.com', bio: 'hello' }
console.log(u)
```

The classic use: PATCH payloads. Your full `User` type requires `name` and `email`, but a PATCH request only needs whatever changed — `Partial<User>` captures that exactly.

## Readonly

`Readonly<T>` makes every property `readonly`. Useful for immutable config, Redux state, and frozen fixtures.

```ts playground
interface Config {
  apiUrl: string
  timeout: number
  retries: number
}

function createConfig(raw: Config): Readonly<Config> {
  return Object.freeze(raw)
}

const cfg = createConfig({ apiUrl: 'https://api.example.com', timeout: 5000, retries: 3 })

// cfg.apiUrl = 'https://evil.com'  // ❌ cannot assign to readonly property
// Hover the error above.

console.log(cfg.apiUrl)
```

Note: `Readonly` is *shallow* — nested objects remain mutable. For deep immutability you need a recursive mapped type (covered in tier 3).

## Record

`Record<Keys, Value>` builds an object type with known keys and a uniform value type. Think of it as a typed lookup map.

```ts playground
type Role = 'admin' | 'editor' | 'viewer'
type Permission = 'read' | 'write' | 'delete'

// Every role must have a list of permissions — Record enforces no key is missing
const permissions: Record<Role, Permission[]> = {
  admin:  ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
}

function can(role: Role, action: Permission): boolean {
  return permissions[role].includes(action)
}

console.log(can('editor', 'delete'))  // false
console.log(can('admin', 'delete'))   // true
```

`Record<string, unknown>` is also the idiomatic replacement for `{ [key: string]: any }` — it avoids `any` while still being open-ended.

## Pick and Omit

`Pick<T, Keys>` keeps only the named properties. `Omit<T, Keys>` drops them.

```ts playground
interface User {
  id: number
  name: string
  email: string
  passwordHash: string
  createdAt: string
}

// Public DTO: never send passwordHash to the client
type PublicUser = Omit<User, 'passwordHash'>

// Profile form only needs name and email
type ProfileForm = Pick<User, 'name' | 'email'>

const profileData: ProfileForm = { name: 'Alice', email: 'alice@example.com' }
// profileData.id         // ❌ not in Pick
// profileData.passwordHash // ❌ not in Pick

const apiResponse: PublicUser = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
  createdAt: '2024-01-01',
}

console.log('DTO:', JSON.stringify(apiResponse))
console.log('Form:', JSON.stringify(profileData))
```

Rule of thumb: use `Omit` when the *exclusion set* is small (drop 1–2 sensitive fields). Use `Pick` when the *inclusion set* is small (you only need a few fields).

## They are just mapped types in disguise

All six utility types are implemented as mapped types in TypeScript's own `lib.d.ts`. Here is a simplified view:

```ts
type Partial<T>  = { [K in keyof T]?: T[K] }
type Required<T> = { [K in keyof T]-?: T[K] }      // -? removes optional
type Readonly<T> = { readonly [K in keyof T]: T[K] }
type Record<K extends keyof any, V> = { [P in K]: V }
type Pick<T, K extends keyof T>    = { [P in K]: T[P] }
type Omit<T, K extends keyof any>  = Pick<T, Exclude<keyof T, K>>
```

This is a teaser for tier 3's Mapped Types lesson. Once you understand `[K in keyof T]`, you can build your own shapers for any transformation your codebase needs.

## Where you'll see this in real apps

- **PATCH payloads** — `Partial<User>` is the standard type for REST PATCH request bodies in Express, Fastify, and Next.js API routes.
- **Form state** — React form libraries (React Hook Form, Formik) use `Partial<Schema>` for touched/dirty tracking because not every field has been touched yet.
- **Lookup maps** — `Record<UserId, CachedProfile>` models in-memory caches; `Record<Role, Permission[]>` models RBAC tables; `Record<string, RouteHandler>` models routers.
- **Public DTOs** — `Omit<User, 'passwordHash' | 'internalNotes'>` is the pattern every backend uses to strip sensitive fields before serializing a response.
- **Redux / Zustand slices** — `Readonly<State>` on the state interface prevents accidental mutation outside reducers.
- **Component prop subsets** — `Pick<ButtonProps, 'size' | 'variant'>` is common when a wrapper component forwards only a subset of an inner component's props.

## Recap

- `Partial<T>` — all properties optional; use for PATCH bodies and form state.
- `Required<T>` — all properties required; use when guaranteeing completeness.
- `Readonly<T>` — all properties readonly; shallow — nested objects stay mutable.
- `Record<Keys, Value>` — typed lookup map; cleaner than an index signature when keys are known.
- `Pick<T, Keys>` — keep named properties; use when inclusion set is small.
- `Omit<T, Keys>` — drop named properties; use when exclusion set is small.
- Under the hood they are all mapped types — tier 3 shows you how to build your own.
