import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/03-narrowing',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-na-1',
      prompt: 'What is the type of `x` inside the `if` block?',
      code: `declare const x: string | number | null

if (typeof x === 'string') {
  // x here?
}`,
      choices: ['string | number | null', 'string', 'string | null', 'number'],
      answer: 1,
      explanation:
        "The `typeof x === 'string'` check eliminates `number` and `null` from the union. Inside the `if` branch, TypeScript knows `x` can only be `string`.",
    },
    {
      kind: 'mc',
      id: 't2-na-2',
      prompt: 'Which narrowing technique works best for plain objects that are not class instances?',
      choices: [
        '`instanceof` — it works for any object',
        '`typeof` — it returns `"object"` for all objects',
        '`in` — checks if a distinguishing property exists',
        'Truthiness — checking `if (obj)` narrows to the exact shape',
      ],
      answer: 2,
      explanation:
        "`typeof` returns `'object'` for all object types without distinguishing between shapes. `instanceof` requires a constructor, so it fails for plain objects. The `in` operator checks property presence, which is the idiomatic way to narrow between plain object shapes that share different properties.",
    },
    {
      kind: 'type-eval',
      id: 't2-na-3',
      prompt: 'What is the type of `value` after the `if` block?',
      code: `declare function getValue(): string | null

const value = getValue()
if (value === null) {
  throw new Error('Oops')
}
// typeof value here?`,
      choices: ['string | null', 'null', 'string', 'never'],
      answer: 2,
      explanation:
        "The `throw` inside the `if (value === null)` block means execution continues below only when `value` is NOT null. TypeScript's control-flow analysis removes `null` from the type after the branch that always throws, leaving `string`.",
    },
    {
      kind: 'tf',
      id: 't2-na-4',
      prompt:
        '`array.filter(Boolean)` automatically narrows a `(string | null)[]` to `string[]` in TypeScript.',
      answer: false,
      explanation:
        "`filter(Boolean)` removes falsy values at runtime, but TypeScript's type for `Array.prototype.filter` does not automatically narrow the element type. The result is still `(string | null)[]`. You need a type predicate: `.filter((v): v is string => v !== null)` to get `string[]`.",
    },
    {
      kind: 'mc',
      id: 't2-na-5',
      prompt:
        'After this code, what is the type of `pet` in the `else` branch?\n`if ("meow" in pet)` where `pet: Cat | Dog | Bird`, and `Cat` has `meow`, `Dog` has `bark`, `Bird` has `fly` and `meow`.',
      choices: [
        'Dog',
        'Cat | Dog | Bird',
        'Dog | Bird',
        'Cat | Bird',
      ],
      answer: 0,
      explanation:
        "In the `else` branch, TypeScript knows `'meow' in pet` was false, so `pet` cannot be `Cat` or `Bird` (both have `meow`). Only `Dog` remains.",
    },
    {
      kind: 'mc',
      id: 't2-na-6',
      prompt:
        'What does "control-flow analysis" (CFA) mean in TypeScript?',
      choices: [
        'TypeScript analyzes if/else branches to track which types are possible at each point in the code',
        'TypeScript records all runtime type checks to speed up re-compilation',
        'TypeScript enforces that every branch of an if/else must have the same type',
        'TypeScript uses control-flow graphs to detect unused variables',
      ],
      answer: 0,
      explanation:
        "Control-flow analysis means TypeScript tracks what types are possible at each point in the code based on checks (typeof, instanceof, in, equality) and control flow (if, else, return, throw). This is what allows a type to be `string | null` before a check and just `string` after it.",
    },
  ],
}
