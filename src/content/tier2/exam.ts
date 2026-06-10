import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: 'tier2',
  title: 'Tier 2 Exam — Intermediate TypeScript',
  ask: 15,
  passPct: 80,
  questions: [
    // ── Lessons 01–02: Unions, Intersections, Discriminated Unions ──────────

    {
      kind: 'type-eval',
      id: 't2-exam-01',
      prompt: 'What does `AB` evaluate to?',
      code: `type A = { x: number }
type B = { y: string }
type AB = A & B`,
      choices: [
        '`{ x: number } | { y: string }`',
        '`{ x: number; y: string }`',
        '`never`',
        '`{ x?: number; y?: string }`',
      ],
      answer: 1,
      explanation:
        'The intersection `A & B` requires an object to satisfy both `A` and `B` simultaneously, producing `{ x: number; y: string }`. It is not a union — the result has all properties from both types.',
    },
    {
      kind: 'mc',
      id: 't2-exam-02',
      prompt: 'A discriminated union uses a shared "discriminant" property. What is the key requirement for a property to serve as a discriminant?',
      choices: [
        'It must be a `string` type',
        'It must hold a literal type (or union of literals) that is unique per variant',
        'It must be named `type` or `kind`',
        'It must be optional in every variant',
      ],
      answer: 1,
      explanation:
        'The discriminant property must carry a literal type that is *unique to each variant* — so TypeScript can narrow by comparing the literal. The property name can be anything; `type` and `kind` are conventions, not requirements.',
    },
    {
      kind: 'tf',
      id: 't2-exam-03',
      prompt: '`string | number` is a wider type than `string` alone — a value typed as `string` is always assignable to `string | number`.',
      answer: true,
      explanation:
        'A union is *wider* because it accepts more possible values. `string` is a *subtype* of `string | number`, so any `string` value satisfies the union. Assigning in the other direction (union to `string`) would require narrowing.',
    },

    // ── Lesson 03: Narrowing ─────────────────────────────────────────────────

    {
      kind: 'mc',
      id: 't2-exam-04',
      prompt: 'Inside `if (typeof x === "string")`, what does TypeScript infer the type of `x` to be (assuming `x: string | number | boolean`)?',
      choices: ['`string | number | boolean`', '`string`', '`number | boolean`', '`unknown`'],
      answer: 1,
      explanation:
        '`typeof x === "string"` is a *type guard* that TypeScript understands. Inside the true branch it narrows `x` from `string | number | boolean` to just `string`.',
    },
    {
      kind: 'type-eval',
      id: 't2-exam-05',
      prompt: 'What is the type of `x` after the `if` block?',
      code: `declare function f(x: string | number): void
function example(x: string | number) {
  if (typeof x === 'string') {
    return
  }
  // x here is?
}`,
      choices: ['`string | number`', '`string`', '`number`', '`never`'],
      answer: 2,
      explanation:
        'The `if` branch returns early when `x` is a `string`. After the block, TypeScript knows `x` was NOT a string — so it narrows the remaining type to `number`.',
    },

    // ── Lesson 04: Type Guards & Assertion Functions ──────────────────────

    {
      kind: 'mc',
      id: 't2-exam-06',
      prompt: 'A function with return type `value is SomeType` is called a:',
      choices: [
        'Type assertion function',
        'User-defined type guard',
        'Discriminant function',
        'Inference helper',
      ],
      answer: 1,
      explanation:
        'A function returning `value is SomeType` is a *user-defined type guard*. When it returns `true`, TypeScript narrows `value` to `SomeType` in the calling scope. An *assertion function* uses `asserts value is SomeType` and throws instead of returning false.',
    },
    {
      kind: 'tf',
      id: 't2-exam-07',
      prompt: 'An assertion function (`asserts condition`) narrows the type in the calling scope if it does NOT throw.',
      answer: true,
      explanation:
        'An assertion function with `asserts x is T` is expected to throw if the condition is not met. If it returns normally, TypeScript assumes the assertion passed and narrows `x` to `T` in the calling scope — just like a type guard, but via the throw-or-return mechanism.',
    },

    // ── Lessons 05–06: Generics ──────────────────────────────────────────────

    {
      kind: 'type-eval',
      id: 't2-exam-08',
      prompt: 'What is the inferred return type of `wrap(42)`?',
      code: `function wrap<T>(value: T): { value: T } {
  return { value }
}`,
      choices: [
        '`{ value: unknown }`',
        '`{ value: number }`',
        '`{ value: T }`',
        '`{ value: 42 }`',
      ],
      answer: 1,
      explanation:
        'TypeScript infers `T = number` from the argument `42`, so `wrap(42)` returns `{ value: number }`. Generic inference produces the widened type `number` (not the literal `42`) unless `as const` is used.',
    },
    {
      kind: 'mc',
      id: 't2-exam-09',
      prompt: 'What does the constraint `<T extends object>` mean?',
      choices: [
        'T must be a plain object with at least one property',
        'T must be assignable to `object` — excludes primitives like `string`, `number`, and `boolean`',
        'T must extend a specific class named `object`',
        'T must be a non-null value',
      ],
      answer: 1,
      explanation:
        '`T extends object` means T must be a non-primitive type. Primitives (`string`, `number`, `boolean`, `symbol`, `bigint`, `null`, `undefined`) are excluded. This is commonly used when you need to pass an object to `Object.keys()` or similar APIs.',
    },
    {
      kind: 'mc',
      id: 't2-exam-10',
      prompt: 'A generic function `function first<T>(arr: T[]): T | undefined` is called with `first([])`. What does TypeScript infer for `T`?',
      choices: [
        '`never`',
        '`undefined`',
        '`unknown`',
        '`any`',
      ],
      answer: 0,
      explanation:
        'An empty array literal `[]` has the inferred type `never[]` — an array of `never` (the bottom type). So TypeScript infers `T = never` and the return type is `never | undefined`, which simplifies to `undefined`.',
    },

    // ── Lesson 07: keyof, typeof, Indexed Access ─────────────────────────────

    {
      kind: 'type-eval',
      id: 't2-exam-11',
      prompt: 'What does `K` evaluate to?',
      code: `const config = {
  host: 'localhost',
  port: 5432,
  ssl: true,
} as const

type K = keyof typeof config`,
      choices: [
        `'host' | 'port' | 'ssl'`,
        `string`,
        `'host' | 'port' | 'ssl' | number | symbol`,
        `{ host: string; port: number; ssl: boolean }`,
      ],
      answer: 0,
      explanation:
        '`typeof config` gives the object type; `keyof` extracts its property names as a union of string literal types: `\'host\' | \'port\' | \'ssl\'`.',
    },
    {
      kind: 'type-eval',
      id: 't2-exam-12',
      prompt: 'What does `V` evaluate to?',
      code: `interface Theme {
  colors: { primary: string; secondary: string }
  spacing: number[]
}
type V = Theme['colors']`,
      choices: [
        '`string`',
        '`{ primary: string; secondary: string }`',
        '`string | number`',
        '`keyof Theme`',
      ],
      answer: 1,
      explanation:
        'Indexed access type `Theme[\'colors\']` looks up the type of the `colors` property in `Theme`, which is `{ primary: string; secondary: string }`.',
    },

    // ── Lessons 08–09: Utility Types ─────────────────────────────────────────

    {
      kind: 'mc',
      id: 't2-exam-13',
      prompt: 'You need a type that maps each `"admin" | "editor" | "viewer"` string to a `string[]` of permissions. Which is correct?',
      choices: [
        `Pick<'admin' | 'editor' | 'viewer', string[]>`,
        `Partial<{ admin: string[]; editor: string[]; viewer: string[] }>`,
        `Record<'admin' | 'editor' | 'viewer', string[]>`,
        `Omit<string[], 'admin' | 'editor' | 'viewer'>`,
      ],
      answer: 2,
      explanation:
        '`Record<Keys, Value>` creates an object type where each key in `Keys` maps to `Value`. `Record<\'admin\' | \'editor\' | \'viewer\', string[]>` is the right tool — it requires all three keys to be present with `string[]` values.',
    },
    {
      kind: 'type-eval',
      id: 't2-exam-14',
      prompt: 'What does `R` evaluate to?',
      code: `declare function compute(x: number, y: number): { sum: number; product: number }
type R = Awaited<Promise<ReturnType<typeof compute>>>`,
      choices: [
        '`Promise<{ sum: number; product: number }>`',
        '`{ sum: number; product: number }`',
        '`number`',
        '`ReturnType<typeof compute>`',
      ],
      answer: 1,
      explanation:
        '`ReturnType<typeof compute>` is `{ sum: number; product: number }`. Wrapping in `Promise<...>` gives `Promise<{ sum: number; product: number }>`. `Awaited` then unwraps the promise, leaving `{ sum: number; product: number }`.',
    },

    // ── Lessons 10–14: Classes, Modules, Declarations, Strict, Errors ────────

    {
      kind: 'mc',
      id: 't2-exam-15',
      prompt: 'What does `implements` do when applied to a class?',
      choices: [
        'It copies all methods from the interface into the class at runtime',
        'It is a compile-time check that the class satisfies the interface — no runtime effect',
        'It prevents the class from being extended',
        'It makes all class methods public',
      ],
      answer: 1,
      explanation:
        '`implements` is a compile-time assertion only. TypeScript checks that the class has all required members, but the keyword is erased at compile time and produces no JavaScript output.',
    },
    {
      kind: 'tf',
      id: 't2-exam-16',
      prompt: '`import type { Foo }` guarantees that no runtime `import` statement is emitted in the compiled JavaScript output.',
      answer: true,
      explanation:
        '`import type` is a type-only import that TypeScript (and transpilers like esbuild/SWC) unconditionally erase. A regular `import` for a type-only binding *might* be emitted depending on the tool and settings, but `import type` is guaranteed to disappear.',
    },
    {
      kind: 'mc',
      id: 't2-exam-17',
      prompt: 'You catch an error typed as `unknown` and want to access `.message`. What is the correct approach?',
      choices: [
        'Cast it: `(err as Error).message`',
        'Narrow first: `if (err instanceof Error) { err.message }`',
        'Use `(err as any).message`',
        'It is impossible to access `.message` safely',
      ],
      answer: 1,
      explanation:
        'The correct approach is to narrow with `instanceof Error` before accessing `.message`. The cast `as Error` works but bypasses type safety — the value might not actually be an `Error`. Use narrowing (option B) for safe, correct code.',
    },
    {
      kind: 'type-eval',
      id: 't2-exam-18',
      prompt: 'Inside `if (result.ok)`, which properties are accessible?',
      code: `type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: Error }

declare const result: Result<number>

if (result.ok) {
  // accessible here?
}`,
      choices: [
        '`result.value` and `result.error`',
        'Only `result.value` — `error` does not exist on the `ok: true` variant',
        'Only `result.error`',
        'Neither — `result` is narrowed to `never`',
      ],
      answer: 1,
      explanation:
        'Inside `if (result.ok)`, TypeScript narrows `result` to `{ ok: true; value: T }`. Only `value` is present on that branch; accessing `result.error` would be a type error.',
    },
    {
      kind: 'mc',
      id: 't2-exam-19',
      prompt: 'A `.d.ts` file uses `declare module \'my-lib\' { ... }`. What does this accomplish?',
      choices: [
        'It installs the `my-lib` package at runtime',
        'It provides TypeScript with the type shape of the `my-lib` module, which has no built-in types',
        'It re-exports the module under a new name',
        'It marks the module as deprecated',
      ],
      answer: 1,
      explanation:
        'An ambient module declaration (`declare module \'pkg\'`) teaches TypeScript the type shape of a module it otherwise knows nothing about. This is the standard pattern for adding types to untyped npm packages that have no `@types/*` package.',
    },
    {
      kind: 'mc',
      id: 't2-exam-20',
      prompt: 'Which strict flag makes `null` and `undefined` distinct types that are not assignable to `string` or `number`?',
      choices: [
        'noImplicitAny',
        'strictPropertyInitialization',
        'strictNullChecks',
        'useUnknownInCatchVariables',
      ],
      answer: 2,
      explanation:
        '`strictNullChecks` is the flag that separates `null` and `undefined` into their own types. Without it, both are assignable to any type — the source of countless runtime null-dereference errors. It is the most impactful flag in the `strict` bundle.',
    },
  ],
}
