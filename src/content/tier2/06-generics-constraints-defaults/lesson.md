# Generics II — Constraints & Defaults

Plain type parameters (`<T>`) let TypeScript infer any type from the call site. But sometimes you need to *restrict* what T can be — for example, a function that reads object properties needs to know that T is at least an object, not a primitive. The `extends` keyword in a type parameter is how you encode those restrictions.

## `extends` constraints

A constraint says "T can be any type, as long as it satisfies this shape":

```ts playground
// Without constraint — TypeScript doesn't know T has a .name property:
// function greet<T>(obj: T): string { return obj.name }  // ❌ error

// With constraint — T must have at least a name property:
function greet<T extends { name: string }>(obj: T): string {
  return `Hello, ${obj.name}!`
}

// T can be any object that has name:
greet({ name: 'Alice' })                        // ✅ T = { name: string }
greet({ name: 'Bob', age: 30, role: 'admin' })  // ✅ T = full object

// greet(42)        // ❌ number doesn't have name
// greet('Alice')   // ❌ string doesn't have name

console.log(greet({ name: 'Alice', id: 1 }))
```

The constraint `T extends { name: string }` means "T must be assignable to `{ name: string }`" — any object with *at least* a `name: string` property satisfies it.

## The `keyof` constraint pattern

The most powerful generic pattern for object access combines `T extends object` with `K extends keyof T`:

```ts playground
// Get a property from an object with full type safety:
function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 1, name: 'Alice', role: 'admin' }

const id   = getProp(user, 'id')    // T[K] = number
const name = getProp(user, 'name')  // T[K] = string
// getProp(user, 'email')           // ❌ 'email' is not in keyof typeof user

console.log(id, name)
```

`K extends keyof T` constrains `K` to only the known keys of `T`. The return type `T[K]` (indexed access) gives back exactly the type of that property — no casting, no `any`.

## Building a typed `pick`

`getProp` picks one property. You can extend the pattern to pick multiple properties — this is how TypeScript's built-in `Pick<T, K>` works under the hood:

```ts playground
function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) {
    result[key] = obj[key]
  }
  return result
}

const product = {
  id: 'p1',
  name: 'Widget',
  price: 9.99,
  category: 'tools',
  inStock: true,
}

const summary = pick(product, ['name', 'price'])
// summary: { name: string; price: number }
// summary.id  // ❌ not picked

console.log(summary)
```

## A repository pattern with constraints

Constraints shine in real architectural patterns. A generic repository that works for any entity with an `id` field:

```ts playground
interface Repository<T extends { id: string }> {
  findById(id: string): T | undefined
  save(entity: T): void
  delete(id: string): void
  findAll(): T[]
}

interface User {
  id: string
  name: string
  email: string
}

interface Post {
  id: string
  title: string
  authorId: string
}

// Both satisfy the constraint because both have id: string:
declare const userRepo: Repository<User>
declare const postRepo: Repository<Post>

// Use fully-typed:
const user = userRepo.findById('u1')  // User | undefined
const post = postRepo.findById('p1')  // Post | undefined

console.log('user:', user, 'post:', post)
```

The constraint `T extends { id: string }` prevents `Repository<number>` or `Repository<{ name: string }>` — at the declaration site, TypeScript ensures every entity has an `id`.

## Default type parameters

Like function default arguments, type parameters can have defaults. This is useful when the most common case is obvious but callers can override:

```ts playground
// Default to string — common case for text processing:
function createList<T = string>(): T[] {
  return []
}

const strings = createList()          // T defaults to string → string[]
const numbers = createList<number>()  // explicit → number[]

// Useful in interfaces too:
interface PaginatedResponse<T, Cursor = string> {
  items: T[]
  nextCursor: Cursor | null
  total: number
}

interface User { id: string; name: string }

// Use default cursor type (string):
const page1: PaginatedResponse<User> = {
  items: [],
  nextCursor: 'abc123',
  total: 42,
}

// Override with a number-based cursor:
const page2: PaginatedResponse<User, number> = {
  items: [],
  nextCursor: 100,
  total: 42,
}

console.log(page1.nextCursor, page2.nextCursor)
```

## Constrained inference in practice

When you write `<T extends SomeType>`, TypeScript infers the most specific type that satisfies the constraint. This is how libraries like Zod maintain full literal-type inference:

```ts playground
function makeConfig<T extends Record<string, string | number | boolean>>(config: T): T {
  return config
}

// T is inferred as the exact literal shape, not just Record<string, ...>:
const config = makeConfig({
  host: 'localhost',
  port: 5432,
  ssl: false,
})

// config.host is 'localhost' (literal), config.port is 5432 (literal)
// Hover to verify the exact types:
type ConfigType = typeof config

console.log(config.host, config.port, config.ssl)
```

## Where you'll see this in real apps

- **Object utilities** — `lodash.pick`, `lodash.omit`, `Object.assign` are typed with `K extends keyof T` patterns. Understanding this lets you read their signatures and write similar utilities.
- **ORMs and query builders** — Prisma's `findMany<T>` and `select` use `K extends keyof T` so `select: { name: true }` returns `{ name: string }` not a generic object.
- **Repository / DAO pattern** — backend services commonly write `class BaseRepository<T extends { id: string }>` to get typed CRUD operations for free.
- **React component generics** — `<Table<Row> data={rows} columns={...} />` constrains Row to objects, then `columns` is typed as `Column<Row>[]` — keyof Row powers the column definitions.
- **Form libraries** — React Hook Form's `useForm<FormValues>` uses `extends Record<string, unknown>` to constrain form values to objects, then `register('email')` is typed via keyof.
- **API clients** — typed fetch wrappers like ky or wretch use `<T extends object>` to constrain response shapes, avoiding wild-card `any` returns.

## Recap

- `T extends Constraint` limits what types can be passed for T — useful when you need to call methods or access properties on T.
- `K extends keyof T` is the keyof pattern for safe property access; the return type `T[K]` gives the exact property type.
- Default type parameters (`<T = string>`) make the most common case ergonomic while staying flexible.
- Constrained inference: TypeScript infers the *most specific* type that satisfies the constraint, preserving literals.
- The repository pattern (`T extends { id: string }`) is a flagship real-world use of generic constraints.
