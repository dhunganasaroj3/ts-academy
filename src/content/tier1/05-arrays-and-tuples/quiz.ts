import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/05-arrays-and-tuples',
  questions: [
    {
      kind: 'type-eval',
      id: 't1-at-1',
      prompt: 'What type does TypeScript infer for `arr`?',
      code: `const arr = [1, 'hello', true]`,
      choices: [
        '[number, string, boolean]',
        '(number | string | boolean)[]',
        'any[]',
        'unknown[]',
      ],
      answer: 1,
      explanation:
        'TypeScript infers an array type whose element type is the union of all literal types present. Since the literal is not `as const`, elements widen to their base types: `number | string | boolean`.',
    },
    {
      kind: 'mc',
      id: 't1-at-2',
      prompt: 'What does `readonly string[]` prevent you from doing?',
      choices: [
        'Reading elements with an index',
        'Passing the array to a function',
        'Calling `.push()`, `.pop()`, or modifying elements by index',
        'Using `.map()` or `.filter()`',
      ],
      answer: 2,
      explanation:
        '`readonly` arrays forbid mutation: `.push`, `.pop`, `.splice`, and index assignment all produce type errors. Non-mutating methods like `.map`, `.filter`, `.concat` are still available.',
    },
    {
      kind: 'type-eval',
      id: 't1-at-3',
      prompt: 'What is the type of `second` after destructuring?',
      code: `const pair: [string, number] = ['Alice', 42]
const [first, second] = pair`,
      choices: ['string | number', 'number', 'string', 'unknown'],
      answer: 1,
      explanation:
        'Destructuring a tuple preserves per-position types. The second element of `[string, number]` is `number`, so `second` is typed as `number`.',
    },
    {
      kind: 'tf',
      id: 't1-at-4',
      prompt: '`T[]` and `Array<T>` are two different types with different capabilities.',
      answer: false,
      explanation:
        '`T[]` is just shorthand syntax for `Array<T>`. They produce identical types and are completely interchangeable.',
    },
    {
      kind: 'mc',
      id: 't1-at-5',
      prompt: 'You write `const point = [10, 20]`. What must you do to get the type `[number, number]` instead of `number[]`?',
      choices: [
        'Use `let` instead of `const`',
        'Add an explicit annotation: `const point: [number, number] = [10, 20]`',
        'TypeScript always infers tuples for two-element arrays',
        'Use `Array<number>`',
      ],
      answer: 1,
      explanation:
        'TypeScript infers `number[]` from `[10, 20]` because it doesn\'t know you mean a fixed-length pair. You must either add an explicit tuple annotation or append `as const` (which gives `readonly [10, 20]`).',
    },
  ],
}
