# keyof, typeof & Indexed Access

JavaScript developers derive things from other things at runtime all the time: `Object.keys(config)` gives you the property names, `config[key]` reads a value. TypeScript has type-level equivalents that derive *types* from other types — and from runtime data structures. These three operators — `keyof`, `typeof`, and indexed access `T[K]` — are the foundation of "derive your types from your data" patterns.

## `keyof`: the union of an object's property names

`keyof T` produces a union of all the *known property name* types of `T`:

```ts playground
interface User {
  id: number
  name: string
  email: string
  active: boolean
}

type UserKey = keyof User
// 'id' | 'name' | 'email' | 'active'

function getField(user: User, key: UserKey): User[UserKey] {
  return user[key]
}

const user: User = { id: 1, name: 'Alice', email: 'alice@example.com', active: true }
console.log(getField(user, 'name'))   // 'Alice'
// getField(user, 'password')          // ❌ 'password' not in UserKey
```

`keyof` distributes over intersection types and works with index signatures too.

## `typeof` at the type level

JavaScript's `typeof` is a runtime operator. TypeScript has a *type-level* `typeof` that extracts the type of a variable, function, or expression:

```ts playground
const config = {
  host: 'localhost',
  port: 5432,
  ssl: false,
}

type Config = typeof config
// { host: string; port: number; ssl: boolean }

// Now keyof + typeof gives you the keys of the data:
type ConfigKey = keyof typeof config
// 'host' | 'port' | 'ssl'

function readConfig<K extends keyof typeof config>(key: K): typeof config[K] {
  return config[key]
}

console.log(readConfig('host'))  // 'localhost'
console.log(readConfig('port'))  // 5432
```

`typeof` on a variable in a *type position* gives you its type — not a string at runtime.

## Indexed access types: `T[K]`

Just like JavaScript's `obj[key]` reads a value, TypeScript's `T[K]` reads a property type:

```ts playground
interface Post {
  id: string
  title: string
  author: { name: string; email: string }
  tags: string[]
}

type PostId     = Post['id']       // string
type PostTitle  = Post['title']    // string
type PostAuthor = Post['author']   // { name: string; email: string }
type PostTags   = Post['tags']     // string[]
type TagItem    = Post['tags'][number]  // string  (array element type)

// Deep access:
type AuthorEmail = Post['author']['email']  // string

console.log('Type-level indexing works at compile time, not runtime')
```

## `T[keyof T]`: the union of all value types

Combining indexed access with `keyof` gives you the union of all *values* in an object:

```ts playground
interface Status {
  active: 'active'
  inactive: 'inactive'
  pending: 'pending'
}

type StatusValue = Status[keyof Status]
// 'active' | 'inactive' | 'pending'

// This pattern is common with const objects:
const ROLES = {
  admin: 'admin',
  user: 'user',
  moderator: 'moderator',
} as const

type Role = typeof ROLES[keyof typeof ROLES]
// 'admin' | 'user' | 'moderator'

const role: Role = 'admin'
console.log(role)
```

## Config-driven types: deriving from const data

This is the flagship real-world pattern: define your data once as a `const`, then derive all types from it. The types stay in sync automatically:

```ts playground
const palette = {
  primary:   '#0070f3',
  secondary: '#7928ca',
  success:   '#17c964',
  warning:   '#f5a623',
  danger:    '#f31260',
} as const

// Derive the valid color names from the data — no duplication:
type Color = keyof typeof palette
// 'primary' | 'secondary' | 'success' | 'warning' | 'danger'

type ColorValue = typeof palette[Color]
// '#0070f3' | '#7928ca' | '#17c964' | '#f5a623' | '#f31260'

function getColor(name: Color): ColorValue {
  return palette[name]
}

console.log(getColor('primary'))
// getColor('purple')  // ❌ not in palette
```

If you add `'info': '#0080ff'` to `palette`, TypeScript automatically adds `'info'` to `Color` — no manual update needed.

## Array element type with `T[number]`

For arrays and tuples, `T[number]` extracts the element type:

```ts playground
const PERMISSIONS = ['read', 'write', 'delete', 'admin'] as const

type Permission = typeof PERMISSIONS[number]
// 'read' | 'write' | 'delete' | 'admin'

function hasPermission(perm: Permission, user: { permissions: Permission[] }): boolean {
  return user.permissions.includes(perm)
}

const user = { permissions: ['read', 'write'] as Permission[] }
console.log(hasPermission('read', user))   // true
console.log(hasPermission('admin', user))  // false
// hasPermission('execute', user)  // ❌ not in Permission
```

## Where you'll see this in real apps

- **Config-driven design systems** — Tailwind's plugin types, Chakra UI's theme tokens, and design-system packages all use `keyof typeof theme` to derive string unions from a theme object. Change the theme; the union updates automatically.
- **Prisma's generated types** — `Prisma.UserSelect` is derived from the model shape via indexed access; `keyof Prisma.User` gives you the column names you can query.
- **Route tables** — `const routes = { home: '/', about: '/about' } as const` then `type RouteName = keyof typeof routes` makes route references type-safe across the app.
- **i18n translation keys** — translation libraries derive `TranslationKey` from the literal translation object via `keyof typeof translations`, so missing or typo'd keys are compile errors.
- **Typed environment variables** — `type EnvKey = keyof typeof process.env` (or a validated `const env` object) restricts access to known env var names.
- **Object utility functions** — `Object.keys`, `Object.entries`, and `Object.values` in TypeScript libraries are typed with `keyof T` patterns so their returns carry proper types.

## Recap

- `keyof T` produces the union of all property name *types* of T — use it to constrain key parameters.
- `typeof variable` in a type position extracts the TypeScript type of a value — bridging values and types.
- `T[K]` (indexed access) reads a property type at compile time, just like `obj[key]` reads a value at runtime.
- `T[keyof T]` gives the union of all property value types.
- `typeof CONST[keyof typeof CONST]` and `typeof ARRAY[number]` are the standard patterns for deriving types from const data — the types automatically stay in sync with the data.
