# Mapped Types

In JavaScript, `Object.keys(obj).map(k => transform(k))` iterates over an object's keys and produces a new structure. Mapped types do the same at the type level: `{ [K in keyof T]: NewType }` iterates over every key of T and transforms the value type.

```ts playground
type User = { id: number; name: string; email: string }

// Make every property optional — like Partial<User>
type Partial_User = { [K in keyof User]?: User[K] }
// { id?: number; name?: string; email?: string }

// Make every property readonly — like Readonly<User>
type Readonly_User = { readonly [K in keyof User]: User[K] }

const draft: Partial_User = { name: 'Alice' }  // only name, others missing — ok
console.log(draft)
```

The `K in keyof T` iterates over every property name in T, and `T[K]` looks up the original value type. The result is a new object type with the same keys but potentially different modifiers or value types.

## Homomorphic mapping — modifiers are preserved

When you map over `keyof T`, TypeScript calls this a **homomorphic** mapped type — it preserves the optional (`?`) and readonly modifiers of the source:

```ts playground
type Obj = { a?: string; readonly b: number; c: boolean }

// Homomorphic: keyof T preserves source modifiers
type Doubled = { [K in keyof Obj]: Obj[K] }
// { a?: string; readonly b: number; c: boolean }  — modifiers preserved

// Non-homomorphic: a fresh union of keys strips modifiers
type Keys = 'a' | 'b' | 'c'
type Fresh = { [K in Keys]: string }
// { a: string; b: string; c: string }  — no optional/readonly

console.log('hover Doubled — modifiers survive a homomorphic map')
```

## Adding and removing modifiers

Use `+` (add) or `-` (remove) before `readonly` or `?`:

```ts playground
type User = { id?: number; readonly name?: string }

// Remove optional AND readonly
type Required_Mutable<T> = { -readonly [K in keyof T]-?: T[K] }

// Add optional AND readonly
type Partial_Readonly<T> = { +readonly [K in keyof T]+?: T[K] }

type A = Required_Mutable<User>
// { id: number; name: string } — both stripped

type B = Partial_Readonly<User>
// { readonly id?: number; readonly name?: string } — both added

console.log('use + to add, - to remove modifiers')
```

## Build Partial, Readonly, and Required from scratch

```ts playground
type MyPartial<T>  = { [K in keyof T]?: T[K] }
type MyReadonly<T> = { readonly [K in keyof T]: T[K] }
type MyRequired<T> = { [K in keyof T]-?: T[K] }

type Post = { title: string; body?: string; readonly id: number }

type DraftPost   = MyPartial<Post>    // all optional
type FrozenPost  = MyReadonly<Post>   // all readonly
type CompletePost = MyRequired<Post>  // all required (removes ?)

const draft: DraftPost = {}  // empty is fine — all optional
console.log(draft)
```

## Real example: form state from a model

A common React pattern is deriving form state from a domain model type so you never forget to add a field:

```ts playground
type User = { name: string; email: string; age: number }

// Derive form state — each field gets a value and an error slot
type FormState<T> = {
  [K in keyof T]: { value: T[K]; error: string | null }
}

type UserForm = FormState<User>
// {
//   name:  { value: string; error: string | null }
//   email: { value: string; error: string | null }
//   age:   { value: number; error: string | null }
// }

const form: UserForm = {
  name:  { value: 'Alice', error: null },
  email: { value: 'alice@example.com', error: null },
  age:   { value: 30, error: null },
}
console.log(form.name.value)
```

## Real example: permission maps

```ts playground
type Resource = 'post' | 'comment' | 'user'
type Action   = 'read' | 'write' | 'delete'

// Generate a permission object keyed by resource
type Permissions = { [R in Resource]: Set<Action> }

const perms: Permissions = {
  post:    new Set(['read', 'write']),
  comment: new Set(['read']),
  user:    new Set(['read', 'write', 'delete']),
}
console.log([...perms.post])  // ['read', 'write']
```

## Where you'll see this in real apps

- **`Partial<T>`, `Required<T>`, `Readonly<T>`** — all standard library mapped types. `Partial` is everywhere for PATCH payloads and optional form state.
- **Form libraries** — React Hook Form and Formik derive field-level types (`errors`, `touched`, `values`) from the form schema using mapped types.
- **ORM / query builders** — Prisma generates `UserUpdateInput` (all fields optional) from the model type via mapped types.
- **Permission systems** — role-based access control objects are often typed as `{ [R in Resource]: Permission[] }` so adding a new resource forces you to add its permissions.
- **DTO transforms** — mapping a domain model to an API response type (e.g., converting `Date` fields to `string`) with a mapped type.

## Recap

- `{ [K in keyof T]: NewType }` iterates over T's keys — the type-level equivalent of `Object.keys().map()`.
- Homomorphic mapped types (iterating `keyof T`) preserve optional/readonly modifiers from the source.
- Use `-?` to remove optional, `+?` to add it; `-readonly` to remove readonly, `+readonly` to add it.
- `Partial`, `Required`, `Readonly` in the standard library are all one-liner mapped types.
- Mapped types shine when you need to derive related types from a model: form state, permissions, DTO shapes.
