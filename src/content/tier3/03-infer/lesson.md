# The infer Keyword

JavaScript developers use destructuring to pull values out of structures: `const [first] = arr`, `const { name } = user`. TypeScript's `infer` keyword does the same thing — but for *types*. It lets you pull a type out of another type by **pattern matching**.

```ts playground
// Without infer — you can't "reach into" the return type:
type MyReturnType_Wrong<T> = T  // no way to extract the return

// With infer — pattern match the function shape:
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never

function add(a: number, b: number): number { return a + b }

type R = MyReturnType<typeof add>  // number
// Read: "if T is a function that returns something, call that something R"

console.log('hover R — infer extracts the return type')
```

The `infer` keyword introduces a **type variable** that TypeScript fills in during the pattern match. Think of `S extends `${infer A}/${infer B}`` as a regex with named capture groups — except it runs at compile time.

## Inferring in different positions

`infer` works wherever a type appears in a structural position:

```ts playground
// Return position (as above)
type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never

// Parameter position — extract the first argument type
type FirstParam<T> = T extends (first: infer P, ...rest: any[]) => any ? P : never

// Array element type
type ElementOf<T> = T extends (infer E)[] ? E : never

// Promise value
type Resolved<T> = T extends Promise<infer V> ? V : never

type F = (id: number, name: string) => boolean
type R1 = ReturnOf<F>      // boolean
type R2 = FirstParam<F>    // number
type R3 = ElementOf<string[]>  // string
type R4 = Resolved<Promise<User>>  // User (assuming User is declared)

declare type User = { id: number; name: string }
const u: User = { id: 1, name: 'Alice' }
console.log(u)
```

## Building your own Awaited — recursive infer

`Awaited<T>` in the standard library recursively unwraps nested Promises. Here's how to build it:

```ts playground
// Handles Promise<Promise<string>> → string
type MyAwaited<T> =
  T extends Promise<infer V>
    ? MyAwaited<V>   // keep unwrapping if V is also a Promise
    : T

type R1 = MyAwaited<Promise<string>>           // string
type R2 = MyAwaited<Promise<Promise<number>>>  // number
type R3 = MyAwaited<boolean>                   // boolean (not a Promise, return as-is)

console.log('hover R1, R2, R3 — recursive infer unwraps layers')
```

## Extracting the first element of a tuple

```ts playground
type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never

type R1 = First<[string, number, boolean]>  // string
type R2 = First<[42]>                       // 42
type R3 = First<[]>                         // never

console.log('tuple destructuring at the type level')
```

## infer with constraints (TypeScript 4.7+)

You can constrain an `infer` variable directly, preventing the match if the captured type doesn't conform:

```ts playground
// Only match if the return type is a string
type StringReturnType<T> =
  T extends (...args: any[]) => infer R extends string ? R : never

type F1 = (x: number) => 'hello' | 'world'
type F2 = (x: number) => number

type R1 = StringReturnType<F1>  // 'hello' | 'world'
type R2 = StringReturnType<F2>  // never — return is not a string

console.log('infer with a constraint narrows the captured variable')
```

## Where you'll see this in real apps

- **`ReturnType<T>` and `Parameters<T>`** in the standard library both use `infer`. Any codebase that wraps or re-exports functions relies on them.
- **`Awaited<T>`** — powers async inference: `const data: Awaited<ReturnType<typeof fetchUser>>` is a common pattern in React Query-style code.
- **tRPC / React Query** — the router's `inferRouterOutputs<TRouter>` type uses deep `infer` chains to expose per-procedure output types.
- **Zod's `z.infer<typeof schema>`** — uses conditional types with `infer` internally to extract the TypeScript shape from a Zod schema object.
- **Template literal parsing** — `infer` inside template literal patterns extracts route params, query names, and event segments (as seen in the template literal types lesson).

## Recap

- `infer R` introduces a type variable inside a conditional type's extends clause — TypeScript fills it in during the pattern match.
- It works in any structural position: return type, parameter, array element, Promise value, tuple slot.
- Recursive infer enables `MyAwaited<T>` — keep unwrapping until the condition no longer matches.
- `infer R extends string` (TS 4.7+) adds an inline constraint, short-circuiting the match if the captured type doesn't comply.
- The standard library `ReturnType`, `Parameters`, `Awaited`, `InstanceType` are all built on `infer`.
