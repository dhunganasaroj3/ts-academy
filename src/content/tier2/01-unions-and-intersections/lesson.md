# Unions & Intersections

In JavaScript you don't think twice about a function that accepts a string *or* a number — you just write the check at runtime. TypeScript makes that intent explicit with the `|` (union) and `&` (intersection) operators, so the compiler enforces your assumptions instead of letting bugs hide until production.

## Union types: `A | B`

A union type says "this value is one of these types." The critical rule is that you can only access **members that exist on every branch** without narrowing first:

```ts playground
type StringOrNumber = string | number

function double(x: StringOrNumber): StringOrNumber {
  // x.toFixed() would be an error — toFixed lives on number, not string
  // x.toUpperCase() would be an error — toUpperCase lives on string, not number
  // Only the shared interface is available without narrowing:
  console.log(x.toString())  // toString is on both

  if (typeof x === 'number') {
    return x * 2          // narrowed to number ✅
  }
  return x + x            // narrowed to string ✅
}

console.log(double(21))    // 42
console.log(double('Hi'))  // HiHi
```

This is TypeScript forcing you to handle every branch — the compiler knows which operations are safe given what you've checked.

## Nullable fields: the most common real-world union

Before TypeScript's strict null checks, `undefined` and `null` could silently infect any value. Now they're explicit union members:

```ts playground
interface User {
  id: number
  name: string
  bio: string | null        // bio exists but may be null
  deletedAt: Date | undefined  // deletedAt may be absent entirely
}

function renderBio(user: User): string {
  // user.bio.toUpperCase()  // ❌ hover: Object is possibly 'null'
  return user.bio ?? 'No bio provided'  // nullish coalescing narrows inline
}

const user: User = { id: 1, name: 'Gatsby', bio: null, deletedAt: undefined }
console.log(renderBio(user))
```

The annotation `string | null` tells every caller that they *must* handle the null case. Without strict mode this would be silent. With it, the compiler catches the missing check.

## Multi-format parameters

Unions shine when a function accepts the same concept in multiple forms:

```ts playground
type UserId = string | number

interface UserLookupResult {
  id: number
  name: string
}

declare function lookupUser(id: UserId): UserLookupResult

// Both of these are valid and typed:
const byNumber = lookupUser(42)
const byString = lookupUser('user_abc')

console.log('Both calls type-check:', byNumber.name, byString.name)
```

## Intersection types: `A & B`

An intersection says "this value has *all* the members of A *and* B." It's how TypeScript models mixin and merged prop patterns:

```ts playground
interface HasId {
  id: string
}

interface HasTimestamps {
  createdAt: Date
  updatedAt: Date
}

interface WithName {
  name: string
}

// A database entity has all three:
type DbRecord = HasId & HasTimestamps & WithName

const record: DbRecord = {
  id: 'rec_1',
  name: 'First Record',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-06-01'),
}

console.log(`${record.name} created ${record.createdAt.toDateString()}`)
```

Intersections are common in React: a component might accept its own props *and* forwarded HTML element attributes (`ComponentProps & HTMLButtonAttributes`).

## What happens when you intersect conflicting primitives?

This is a key concept: intersecting incompatible types doesn't cause an error at the type definition — the conflict quietly produces `never`:

```ts playground
// Intersecting a type with itself is fine:
type AA = string & string   // string

// Intersecting unrelated primitive types produces never:
type Impossible = string & number  // never — no value is both

// You can see this through assignments:
declare const x: string & number
// x is never, so it can't be used:
// const s: string = x  // actually OK — never is assignable to everything
// But no real value can satisfy string & number

type Result = string & number extends never ? 'yes never' : 'not never'
// Hover Result — it evaluates to 'yes never'
console.log('string & number collapses to never')
```

With *object* types the intersection is fine — properties are merged. Only when primitive types directly conflict does `never` appear.

## Where you'll see this in real apps

- **React component props** — library components routinely do `type ButtonProps = BaseButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>` so you get both custom and native HTML attributes.
- **Nullable API fields** — every REST or GraphQL API has optional/nullable fields; `string | null` and `T | undefined` are ubiquitous in generated API typings (Prisma, OpenAPI tools).
- **Multi-format IDs** — database rows often have `id: string | number` depending on the ORM; union types let you accept both without losing safety.
- **Redux / Zustand state** — the union of all action types (`AddAction | RemoveAction | UpdateAction`) drives the discriminated-union pattern (next lesson).
- **Error handling** — `Result<T, E>` is a `{ ok: true; value: T } | { ok: false; error: E }` union — the foundational pattern for typed error handling without exceptions.
- **Mixin base classes** — when composing classes or objects, intersections let you express "has shape A and shape B" at the type level while you merge implementations at the value level.

## Recap

- `A | B` means "A or B" — you can only access members shared by every branch until you narrow.
- `A & B` means "A and B simultaneously" — all members of both are accessible.
- `string | null` and `T | undefined` are the standard way to express nullable fields under strict mode.
- Intersecting incompatible primitive types (e.g. `string & number`) collapses to `never`.
- Intersecting object types merges their properties — the everyday use case for `&`.
