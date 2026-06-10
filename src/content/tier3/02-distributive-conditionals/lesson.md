# Distributive Conditional Types

You know that `[1,2,3].map(x => x * 2)` applies a function to each element. Conditional types do the same thing to **union members** — automatically, when you write a conditional type with a *naked* type parameter:

```ts playground
type IsString<T> = T extends string ? 'yes' : 'no'

type R = IsString<string | number>
// 'yes' | 'no'
// Equivalent to: IsString<string> | IsString<number>
//             = 'yes'            | 'no'

console.log('hover R — TS maps the conditional over each union member')
```

When `T` is a bare (unwrapped) type parameter and you write `T extends U ? X : Y`, TypeScript fans out over the union — this is **distribution**.

## Why distribution matters: Exclude and filtering unions

The built-in `Exclude<T, U>` is a distributive conditional type:

```ts
type Exclude<T, U> = T extends U ? never : T
```

`never` disappears from unions, so this *filters out* matching members:

```ts playground
type Exclude<T, U> = T extends U ? never : T

type Status = 'pending' | 'success' | 'error' | 'cancelled'
type ActiveStatus = Exclude<Status, 'cancelled'>
// 'pending' | 'success' | 'error'

// Walk through it member-by-member:
// 'pending'   extends 'cancelled' ? never : 'pending'   → 'pending'
// 'success'   extends 'cancelled' ? never : 'success'   → 'success'
// 'error'     extends 'cancelled' ? never : 'error'     → 'error'
// 'cancelled' extends 'cancelled' ? never : 'cancelled' → never
// never disappears from the union

const s: ActiveStatus = 'success'  // ✅
// const bad: ActiveStatus = 'cancelled'  // ❌ uncomment to see error

console.log(s)
```

## Disabling distribution: wrap T in a tuple

Sometimes you *don't* want distribution. The classic case: "is T exactly the union `string | number`?"

```ts playground
// WITH distribution (usually not what you want for equality checks):
type IsStringOrNumber<T> = T extends string | number ? true : false
type R1 = IsStringOrNumber<string | number>  // boolean (true | false)
// Because 'string extends string|number → true' and 'number extends string|number → true'
// The union produces 'true | true' = 'true'... actually works here, but:
type R2 = IsStringOrNumber<string | boolean> // boolean — not false!
// 'string' → true, 'boolean' → false → true | false = boolean

// WITHOUT distribution (tuple wrapper disables it):
type IsExact<T> = [T] extends [string | number] ? true : false
type R3 = IsExact<string | number>  // true
type R4 = IsExact<string | boolean> // false ← correctly rejects

console.log('tuple wrapper disables distribution — [T] extends [U]')
```

Wrapping `T` in a tuple (`[T] extends [U]`) forces TypeScript to evaluate the conditional on the whole union at once.

## The never-disappears effect

A union containing `never` shrinks: `string | never` is just `string`. This is what lets filtering work:

```ts playground
// Filtering tuples out of a union:
type WithoutArrays<T> = T extends any[] ? never : T

type R = WithoutArrays<string | number[] | boolean | string[]>
// string | boolean

// Member by member:
// string   → not an array → string
// number[] → array        → never
// boolean  → not an array → boolean
// string[] → array        → never
// Result: string | never | boolean | never = string | boolean

const x: R = 'hello'
console.log(x)
```

## Gotcha: never as input → never as output

If `T` is `never`, a distributive conditional produces `never` — there are no union members to distribute over:

```ts playground
type IsString<T> = T extends string ? true : false

type R = IsString<never>  // never — NOT false!

// This bites you when you try to check if T is never:
// type IsNever<T> = T extends never ? true : false
// IsNever<never> === never  ← wrong!

// Fix: disable distribution
type IsNever<T> = [T] extends [never] ? true : false
type R2 = IsNever<never>   // true ✅
type R3 = IsNever<string>  // false ✅

console.log('never in → never out (with naked T). Wrap to avoid.')
```

## Where you'll see this in real apps

- **`Exclude<T, U>` and `Extract<T, U>`** — both are distributive conditional types in the standard library. Used constantly to filter event union types, Redux action types, and discriminated union members.
- **`NonNullable<T>`** — filters `null` and `undefined` from any union; works because distribution maps `null → never` and `undefined → never`.
- **Per-member transforms** — mapping a union of status strings to a union of objects: `type StatusRecord<S extends string> = S extends any ? { status: S } : never`.
- **Conditional prop types in React** — e.g., "if the variant is 'icon', require `aria-label`" is implemented with a distributive conditional over the variant union.
- **TypeScript utility `NoInfer<T>`** — internally uses `[T] extends [T]` (non-distributive) to prevent inference on a specific parameter position.

## Recap

- A conditional type with a **naked type parameter** distributes over union members — like `.map()` for types.
- `Exclude<T, U>` is `T extends U ? never : T` — members that match become `never` and vanish.
- Wrap in a tuple (`[T] extends [U]`) to **disable distribution** — useful for exact union equality or `IsNever`.
- `never` input with a distributive conditional produces `never` (no members to iterate).
- `never` in a union disappears: `string | never` = `string`.
