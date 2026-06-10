import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: 'tier1',
  title: 'Tier 1 Exam — Beginner',
  ask: 15,
  passPct: 80,
  questions: [
    // ── 01-primitives-and-inference ──────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't1-exam-1',
      prompt: 'What type does TypeScript infer for `val`?',
      code: `const val = true`,
      choices: ['boolean', 'true', 'any', 'unknown'],
      answer: 1,
      explanation:
        '`const` keeps the literal: `true` rather than the wider `boolean`. If it were `let val = true`, the inferred type would be `boolean`.',
    },
    {
      kind: 'mc',
      id: 't1-exam-2',
      prompt: 'Which location in TypeScript nearly always requires an explicit annotation?',
      choices: [
        'The right-hand side of a `const` declaration',
        'Function parameters',
        'Local variables that are immediately initialized',
        'Return types of arrow functions',
      ],
      answer: 1,
      explanation:
        'TypeScript cannot infer what callers will pass, so function parameters have no default inference — you must annotate them. Everything else is usually inferred from context.',
    },
    // ── 02-any-unknown-never-void ─────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't1-exam-3',
      prompt: 'What is the key behavioral difference between `any` and `unknown`?',
      choices: [
        '`any` is only for variables; `unknown` is for function parameters',
        '`unknown` requires narrowing before use; `any` allows unrestricted access',
        '`any` is slower at runtime',
        '`unknown` automatically widens to `string`',
      ],
      answer: 1,
      explanation:
        'With `unknown` you must use `typeof`, `instanceof`, or another type guard before accessing properties or passing to typed functions. `any` opts out of all checking.',
    },
    {
      kind: 'tf',
      id: 't1-exam-4',
      prompt: 'A function typed as `(): void` cannot return a value.',
      answer: false,
      explanation:
        '`void` means the caller should not use the return value — the function may still return something. Arrow functions in a `(() => void)[]` array can return any value; TypeScript simply ignores it at call sites.',
    },
    // ── 03-literal-types ──────────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't1-exam-5',
      prompt: 'What is the inferred type of `method`?',
      code: `let method = 'GET'`,
      choices: [`'GET'`, 'string', 'HttpMethod', 'any'],
      answer: 1,
      explanation:
        '`let` widens literals to their base type. Even though `\'GET\'` is a string literal, `method` is typed as `string` because it can be reassigned to any other string.',
    },
    {
      kind: 'mc',
      id: 't1-exam-6',
      prompt: 'How do you prevent `config.method` from widening to `string` in `const config = { method: "POST" }`?',
      choices: [
        "Add `as string` after 'POST'",
        "Append `as const` to the object literal",
        'Declare config with `let` instead of `const`',
        'Use an enum for the method field',
      ],
      answer: 1,
      explanation:
        '`as const` makes every property keep its literal type and become `readonly`. Without it, object properties always widen to their base type.',
    },
    // ── 04-type-vs-interface ──────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't1-exam-7',
      prompt: 'Which keyword supports declaration merging (reopening the same name in multiple places)?',
      choices: ['type', 'interface', 'Both equally', 'Neither'],
      answer: 1,
      explanation:
        'Only `interface` supports declaration merging. You can write the same interface name multiple times (even across files) and TypeScript combines all declarations. `type` aliases cannot be reopened.',
    },
    {
      kind: 'mc',
      id: 't1-exam-8',
      prompt: 'Which of these CANNOT be expressed with `interface`?',
      choices: [
        'An object with `id: number` and `name: string`',
        "A union type like `'success' | 'error'`",
        'An interface that extends another interface',
        'An interface with an index signature',
      ],
      answer: 1,
      explanation:
        'Interfaces can only describe object shapes. A union of string literals requires `type`. This is the most common reason to reach for `type` over `interface`.',
    },
    // ── 05-arrays-and-tuples ──────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't1-exam-9',
      prompt: 'What is the type of `second` after destructuring?',
      code: `const pair: [boolean, number] = [true, 42]
const [first, second] = pair`,
      choices: ['boolean | number', 'boolean', 'number', 'unknown'],
      answer: 2,
      explanation:
        'Tuple destructuring preserves per-position types. The second position of `[boolean, number]` is `number`, so `second` is typed as `number`.',
    },
    // ── 06-objects-optional-readonly ─────────────────────────────────────────
    {
      kind: 'tf',
      id: 't1-exam-10',
      prompt: '`readonly` on an object property prevents mutation at runtime (like `Object.freeze`).',
      answer: false,
      explanation:
        '`readonly` is a compile-time check only — TypeScript erases it when generating JavaScript. At runtime, the property is a normal mutable property unless you explicitly freeze the object.',
    },
    {
      kind: 'type-eval',
      id: 't1-exam-11',
      prompt: 'What is the type of `user.bio` given this interface?',
      code: `interface User { name: string; bio?: string }
declare const user: User`,
      choices: ['string', 'string | undefined', 'string | null', 'undefined'],
      answer: 1,
      explanation:
        'An optional property `bio?: string` is equivalent to `bio: string | undefined`. It may hold a `string` value or be absent (reading as `undefined`).',
    },
    // ── 07-enums-vs-literal-unions ────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't1-exam-12',
      prompt: 'Why do most modern TypeScript projects prefer literal unions over enums for status fields?',
      choices: [
        'Literal unions compile to smaller JavaScript because the type is erased completely',
        'Enums do not support string values',
        'Literal unions support declaration merging',
        'Enums are deprecated in TypeScript 5',
      ],
      answer: 0,
      explanation:
        'A literal union like `\'pending\' | \'success\'` disappears in the compiled JS — zero runtime cost, no extra object. An enum generates a JavaScript object. The structural compatibility of literal unions (API strings match directly) is an additional advantage.',
    },
    // ── 08-functions ─────────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't1-exam-13',
      prompt: 'What is the purpose of function overloads in TypeScript?',
      choices: [
        'To allow the function to run faster in hot paths',
        'To give callers a precise return type based on what they pass, instead of a wide union',
        'To let a function accept unlimited parameters',
        'To replace default parameter values',
      ],
      answer: 1,
      explanation:
        'Overloads encode the exact input-output relationship: `parse(string)` returns `number`, `parse(number)` returns `string`. Without overloads, the return type would be `number | string` at every call site and callers would need to narrow manually.',
    },
    // ── 09-assertions-and-non-null ────────────────────────────────────────────
    {
      kind: 'tf',
      id: 't1-exam-14',
      prompt: 'The non-null assertion `!` throws an error at runtime if the value is null.',
      answer: false,
      explanation:
        '`!` is erased during compilation. If the value is `null` at runtime, you get a normal JavaScript TypeError — TypeScript provides no runtime protection.',
    },
    {
      kind: 'type-eval',
      id: 't1-exam-15',
      prompt: 'What is the type of `cfg.level` after this?',
      code: `const cfg = { level: 'info', port: 4000 } as const`,
      choices: ['string', `'info'`, 'readonly string', 'unknown'],
      answer: 1,
      explanation:
        '`as const` freezes every value at its literal type. `cfg.level` is the literal type `\'info\'`, not the wider `string`. The property is also `readonly`.',
    },
    // ── 10-structural-typing ──────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't1-exam-16',
      prompt: 'You pass `{ x: 1, y: 2, z: 3 }` directly as a `Point` argument where `Point = { x: number; y: number }`. What happens?',
      choices: [
        'It compiles fine — extra properties are ignored',
        'TypeScript errors on the excess property `z` because fresh object literals trigger stricter checking',
        'TypeScript errors because `Point` must have exactly two properties',
        'TypeScript widens `Point` to include `z`',
      ],
      answer: 1,
      explanation:
        'Excess property checking fires on fresh object literals passed to a typed target. `z` is not in `Point`, so TypeScript reports an error. The fix is to pass the value through a variable first.',
    },
    {
      kind: 'tf',
      id: 't1-exam-17',
      prompt: 'Two TypeScript classes with the same properties are interchangeable — you can use an instance of one where the other is expected.',
      answer: true,
      explanation:
        'TypeScript uses structural typing. If `class Dog { name: string }` and `class Cat { name: string }` have identical shapes, a `Cat` instance can be passed wherever a `Dog` is expected, and vice versa.',
    },
    {
      kind: 'mc',
      id: 't1-exam-18',
      prompt: 'What technique is used to prevent a `UserId` (which is a `number`) from being accidentally passed where a `ProductId` (also a `number`) is expected?',
      choices: [
        'Making them `readonly`',
        'Using enums instead of number',
        'Branded (nominal) types that add a phantom discriminant property',
        'Annotating both as `unique symbol`',
      ],
      answer: 2,
      explanation:
        'Branded types add a phantom property like `readonly _brand: "UserId"` to the type. Since `UserId` and `ProductId` then have different brands, they are no longer structurally compatible — TypeScript rejects mixing them.',
    },
    {
      kind: 'type-eval',
      id: 't1-exam-19',
      prompt: 'What does the return type of `fail` evaluate to?',
      code: `function fail(msg: string): never {
  throw new Error(msg)
}`,
      choices: ['void', 'undefined', 'never', 'any'],
      answer: 2,
      explanation:
        '`never` is the correct return type for a function that always throws and therefore never reaches a return statement. Unlike `void` (which means "returns undefined"), `never` means "execution does not continue past this call".',
    },
    {
      kind: 'mc',
      id: 't1-exam-20',
      prompt: 'Which statement about `as const` is true?',
      choices: [
        '`as const` widens object properties to their base types',
        '`as const` freezes the object at runtime, preventing mutation',
        '`as const` narrows every value to its literal type and makes properties readonly — at compile time only',
        '`as const` is equivalent to `as unknown`',
      ],
      answer: 2,
      explanation:
        '`as const` is a compile-time assertion that narrows literals and marks properties as `readonly`. It does not call `Object.freeze` or add any runtime protection. It is the safe, recommended form of assertion because it only narrows, never widens.',
    },
  ],
}
