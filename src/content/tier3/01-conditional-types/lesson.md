# Conditional Types

In JavaScript you write `condition ? thenValue : elseValue` all the time. TypeScript has the same construct — but it operates on *types*, not values: `T extends U ? X : Y`. It is an **if/else that runs inside the type system**.

```ts playground
// A type-level if/else: is T a string?
type IsString<T> = T extends string ? 'yes' : 'no'

type A = IsString<string>   // 'yes'
type B = IsString<number>   // 'no'
type C = IsString<'hello'>  // 'yes' — 'hello' is a subtype of string

console.log('hover A, B, C to see the conditional evaluate')
```

The question the `extends` clause asks is: **"is T assignable to U?"** — the same assignability check TypeScript uses everywhere else.

## Reading the syntax

```ts
type NonNullable<T> = T extends null | undefined ? never : T
```

Read this aloud: "If T is assignable to `null | undefined`, produce `never` (eliminate it). Otherwise keep T." This is the *actual definition* of `NonNullable` in TypeScript's standard library — you've been using a conditional type all along.

## Nesting conditionals — type-level chains

Just like `a ? b : c ? d : e` in JS, you can nest conditional types for multi-branch logic:

```ts playground
type TypeName<T> =
  T extends string  ? 'string'  :
  T extends number  ? 'number'  :
  T extends boolean ? 'boolean' :
  T extends null    ? 'null'    :
  T extends undefined ? 'undefined' :
  'object'

type R1 = TypeName<'hello'>   // 'string'
type R2 = TypeName<42>        // 'number'
type R3 = TypeName<null>      // 'null'
type R4 = TypeName<string[]>  // 'object'

console.log('TypeName mirrors typeof — but at the type level')
```

## Generic constraints vs conditional types

These look similar but serve different purposes:

```ts playground
// Constraint: T MUST be a string. Error at the call site if you pass something else.
function shout<T extends string>(s: T): Uppercase<T> {
  return s.toUpperCase() as Uppercase<T>
}

// Conditional: T MAY or MAY NOT be a string. The type adapts.
type Loud<T> = T extends string ? Uppercase<T> : T

type R1 = Loud<'hello'>   // 'HELLO'
type R2 = Loud<42>        // 42 (passed through)

console.log(shout('hello'))  // 'HELLO'
```

Use a **constraint** when the function can only make sense for one kind of input. Use a **conditional** when you want to branch the output type based on the input.

## Reducing API overloads with conditional types

Overloaded function signatures are verbose and brittle. Conditional return types collapse multiple overloads into one signature:

```ts playground
// Without conditional types you'd write 2 overloads:
//   function parse(raw: string): string[]
//   function parse(raw: string[]): string[][]

// With a conditional return type:
type ParseResult<T extends string | string[]> =
  T extends string ? string[] : string[][]

declare function parse<T extends string | string[]>(raw: T): ParseResult<T>

const a = parse('a,b,c')          // string[]
const b = parse(['a,b', 'c,d'])   // string[][]

console.log('one signature, two shapes — hover a and b')
```

## Where you'll see this in real apps

- **`NonNullable<T>`** — the standard library definition is exactly `T extends null | undefined ? never : T`. You'll find it in every React codebase that strips nulls from state.
- **`ReturnType<T>` / `Parameters<T>`** — both are conditional types with `infer` (the next lesson). They power every "extract the type from a function" pattern.
- **React component prop conditionals** — "if `href` is given, render an `<a>`; else a `<button>`". Libraries like Radix encode this with conditional prop types.
- **API client overloads** — libraries like axios and ky use conditional return types so `get<User>()` resolves to `User` but `get()` resolves to `unknown`.
- **`Awaited<T>`** — unwraps nested Promises recursively with a conditional type. Core to how `Promise.all` and async inference work.

## Recap

- `T extends U ? X : Y` is a type-level if/else; the question is "is T assignable to U?".
- `NonNullable<T>` in the standard library is a conditional type: `T extends null | undefined ? never : T`.
- Nesting conditionals builds multi-branch type logic — the same as a JS ternary chain.
- **Constraints** (`T extends U` on a generic parameter) require T to match; **conditional types** adapt the result based on whether T matches.
- One generic function with a conditional return type can replace multiple verbose overloads.
