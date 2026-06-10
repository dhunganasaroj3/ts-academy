# Testing Your Types

You test your runtime behavior with unit tests. But TypeScript types are a program too — and they can regress. A refactor might accidentally widen a return type, a utility type might stop distributing correctly after a dependency upgrade, or a conditional type might start returning `never` where it shouldn't. Without type tests, these regressions are silent: the code compiles, but something is wrong.

## Why types need tests

Runtime tests use `expect(result).toBe(42)`. Type tests use `Expect<Equal<ActualType, ExpectedType>>`. The goal is the same: pin the observable behavior so a future change that breaks it becomes visible.

Type regressions happen in:
- **Library updates** — `@types/lodash` ships a new version; `_.pick`'s return type changes.
- **TypeScript upgrades** — TS 5.x tightens a check and your conditional type now resolves differently.
- **Internal refactors** — you rename a field and a downstream utility type silently returns `never`.

## The `Expect<Equal<X, Y>>` pattern

This is the pattern used by type-challenges and by **this app's exercise checker** — you've already used it in every exercise in this curriculum:

```ts playground
// These ambient helpers are available in this app's exercise test code.
// Here we define them to show how they work:
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? true
    : false

type Expect<T extends true> = T

// A utility type under test:
type MyReturnType<F extends (...args: unknown[]) => unknown> =
  F extends (...args: unknown[]) => infer R ? R : never

// If the types match, no error. If they don't, Equal is 'false' and Expect<false> errors.
type _tests = [
  Expect<Equal<MyReturnType<() => string>, string>>,
  Expect<Equal<MyReturnType<(x: number) => boolean>, boolean>>,
  // Expect<Equal<MyReturnType<() => string>, number>>,  // ← uncomment: type error
]

console.log('type tests pass when this file compiles without errors')
```

The `Equal` type uses a function-based trick that catches deep differences — including `any` vs `unknown`, and `never` vs a real type.

## `@ts-expect-error` as a test assertion

Some things must be rejected. `@ts-expect-error` asserts that the next line produces a type error — and it itself becomes an error if there is NO error:

```ts playground
type PositiveNumber = number & { __brand: 'positive' }

function makePositive(n: number): PositiveNumber {
  if (n <= 0) throw new Error('must be positive')
  return n as PositiveNumber
}

// This must compile:
const p: PositiveNumber = makePositive(5)

// This must NOT compile — @ts-expect-error asserts the rejection:
// @ts-expect-error — a plain number is not assignable to PositiveNumber
const bad: PositiveNumber = 5

console.log('p is:', p)
// If you fix the type so that plain number IS assignable, the @ts-expect-error
// becomes a compile error — the dual assertion.
```

## Testing inference, not just assignability

`never` is assignable to everything, so a plain assignment test would miss "the type collapsed to never." `Equal` catches this because `never` is not equal to `string`:

```ts playground
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? true
    : false
type Expect<T extends true> = T
type NotEqual<A, B> = Equal<A, B> extends true ? false : true

type Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never

type _tests = [
  Expect<Equal<Head<[string, number]>, string>>,
  Expect<Equal<Head<[boolean]>, boolean>>,
  Expect<Equal<Head<[]>, never>>,
  NotEqual<Head<[string, number]>, never>,
]

console.log('inference tested precisely — not just assignability')
```

## Vitest `expectTypeOf`

Vitest ships type-testing utilities that run inside regular test files:

```ts
// vitest type testing (static example):
//
// import { expectTypeOf } from 'vitest'
//
// test('pick returns only selected keys', () => {
//   const user = { id: 1, name: 'Alice', email: 'a@b.com' }
//   const picked = pick(user, ['id', 'name'])
//
//   expectTypeOf(picked).toEqualTypeOf<{ id: number; name: string }>()
//   expectTypeOf(picked).not.toHaveProperty('email')
// })
```

`expectTypeOf` is erased at runtime. The test passes if the type check passes, fails if it doesn't. The failure shows up in your normal test output.

## `tsd` for library authors

`tsd` is the dedicated tool for testing types in npm packages. Write `.test-d.ts` files next to your source:

```ts
// math.test-d.ts (run with npx tsd):
//
// import { add } from './math'
// import { expectType, expectError } from 'tsd'
//
// expectType<number>(add(1, 2))
// expectError(add('a', 'b'))
```

`npx tsd` fails CI if any assertion doesn't hold. This is how `zod`, `xstate`, and `fp-ts` guard their type signatures.

## CI typecheck gate

The minimum type test is `tsc --noEmit`. Add it to your CI pipeline alongside unit tests:

```sh
# package.json scripts:
# "typecheck": "tsc --noEmit"
# "ci": "vitest run && npm run typecheck"
```

For monorepos: `tsc --build --noEmit` checks all packages with project references in dependency order.

## Where you'll see this in real apps

- **This app's exercise engine** — the ambient `Expect<Equal<X, Y>>` helpers you've used throughout this curriculum are exactly this pattern; the checker appends your test code and runs `tsc`.
- **type-challenges** — the famous TypeScript type puzzle repo uses `Expect<Equal<...>>` and `@ts-expect-error` for every challenge and solution.
- **Zod** — both `expectTypeOf` (Vitest) and manual `Expect<Equal<...>>` checks ensure `z.infer` produces the right types after every change.
- **TanStack Query** — `useQuery`, `useMutation` and other hooks have extensive type tests checking generic inference.
- **`type-fest`, `ts-essentials`** — utility type libraries with `.test-d.ts` files and `tsd` in CI for every utility type.

## Recap

- `Expect<Equal<Actual, Expected>>` pins a type: the file fails to compile if the types diverge.
- `@ts-expect-error` asserts rejection: it consumes the expected error and becomes an error if no error occurs.
- `Equal` uses a function-based trick to catch deep mismatches including `any` vs `unknown` and `never`.
- Vitest's `expectTypeOf` integrates type assertions into regular test files.
- `tsd` is the library author's tool: `.test-d.ts` files run with `npx tsd` in CI.
- `tsc --noEmit` as a CI gate is the minimum — it catches any type error anywhere in the project.
