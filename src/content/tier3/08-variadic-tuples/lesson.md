# Variadic Tuple Types

JavaScript's spread syntax lets you combine arrays: `[...a, ...b]`. TypeScript 4.0 brought the same power to the *type level* with **variadic tuple types**: `type Concat<A extends any[], B extends any[]> = [...A, ...B]`. This unlocks precise typing for operations that were previously impossible to express.

```ts playground
type Concat<A extends any[], B extends any[]> = [...A, ...B]

type R = Concat<[1, 2], [3, 4]>
// [1, 2, 3, 4]

// Hover R to verify — it's a concrete tuple, not any[]
console.log('type-level tuple concatenation')
```

## Leading, trailing, and middle rests

Unlike JavaScript arrays, TypeScript 4.0+ allows `...T` (where T is a type parameter constrained to `any[]`) in any position — leading, trailing, or middle. But a tuple may have at most **one rest element**:

```ts playground
// Append an element to the end
type Push<T extends any[], Item> = [...T, Item]

// Prepend an element to the front
type Unshift<T extends any[], Item> = [Item, ...T]

type R1 = Push<[1, 2], 3>        // [1, 2, 3]
type R2 = Unshift<[1, 2], 0>     // [0, 1, 2]

// Leading rest (TypeScript 4.2+):
type DropFirst<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never
type R3 = DropFirst<[string, number, boolean]>  // [number, boolean]

console.log('prepend, append, drop first element — all exact tuples')
```

## Typed function composition — pipe

A pipe function passes the output of one function as the input of the next. Getting the types right previously required many overloads. Variadic tuples make it tractable:

```ts playground
// Two-function pipe — precise types
function pipe2<A, B, C>(
  f: (a: A) => B,
  g: (b: B) => C,
): (a: A) => C {
  return (a) => g(f(a))
}

const doubleString = pipe2(
  (n: number) => n * 2,
  (n: number) => String(n),
)

console.log(doubleString(21))  // '42'
// TypeScript knows the result is string — hover doubleString
```

## Splicing out the first argument with Parameters

Variadic tuples let you reshape `Parameters<F>` — useful for currying and partial application:

```ts playground
// Drop the first parameter from a function signature
type DropFirstParam<F extends (...args: any[]) => any> =
  Parameters<F> extends [any, ...infer Rest]
    ? (...args: Rest) => ReturnType<F>
    : never

type F = (ctx: { userId: string }, id: number, label: string) => boolean
type WithoutCtx = DropFirstParam<F>
// (id: number, label: string) => boolean

declare const withoutCtx: WithoutCtx
withoutCtx(42, 'hello')  // ✅
// withoutCtx('42', 'hello')  // ❌ uncomment to see error
console.log('first param dropped — rest preserved exactly')
```

## Labeled tuple elements

Tuples can have labels for better IDE messages:

```ts playground
// Labeled for readability in IDE hover/error messages
type Pair<K extends string, V> = [key: K, value: V]
type NamedCoord = [x: number, y: number, z?: number]

const coord: NamedCoord = [1, 2]  // z is optional
console.log(coord[0], coord[1])
```

## Where you'll see this in real apps

- **`concat` / `zip` utilities** — typed-functional libraries (fp-ts, remeda) type tuple operations precisely with variadic tuples.
- **Function composition** — `pipe`, `compose`, `flow` in lodash/fp, ramda, and Effect-TS all benefit from variadic tuple typing for N-ary composition.
- **React hooks** — `useMemo`, `useCallback`, and custom hooks that return multiple values use tuple return types; accurate spread typing prevents accidental widening.
- **Express/Hono middleware typing** — middleware chains accumulate context; variadic tuples let each step extend the typed context without losing earlier additions.
- **Test utilities** — `describe.each` and similar table-driven test runners use tuple arrays as row types; variadic tuples make the per-column types precise.

## Recap

- `[...A, ...B]` at the type level concatenates tuple types — the result is a concrete tuple, not a widened array.
- Rest elements (`...T` where T extends `any[]`) can appear at leading, trailing, or middle positions (TypeScript 4.2+).
- `Parameters<F> extends [any, ...infer Rest]` is the standard way to strip the first parameter.
- Labeled tuple elements (`[key: string, value: number]`) improve IDE hover messages without changing the type semantics.
- Variadic tuples are the foundation of precisely-typed N-ary function composition.
