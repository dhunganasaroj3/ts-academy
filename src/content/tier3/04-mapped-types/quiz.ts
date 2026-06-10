import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/04-mapped-types',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-mt-1',
      prompt: 'What does `R` evaluate to?',
      code: `type R = { [K in 'a' | 'b' | 'c']: number }`,
      choices: [
        `{ a: number; b: number; c: number }`,
        `{ a: number } | { b: number } | { c: number }`,
        `Record<string, number>`,
        `number`,
      ],
      answer: 0,
      explanation:
        'Iterating over a union of string literals produces an object with each literal as a key, all with the value type `number`.',
    },
    {
      kind: 'mc',
      id: 't3-mt-2',
      prompt: 'What does `-?` mean in a mapped type like `{ [K in keyof T]-?: T[K] }`?',
      choices: [
        'Remove the key from the result',
        'Remove the optional modifier, making every property required',
        'Make every property readonly',
        'Negate the value type',
      ],
      answer: 1,
      explanation:
        'The `-` prefix on a modifier removes it. `-?` strips the optional (`?`) modifier from each property, making them required. This is exactly how `Required<T>` is implemented.',
    },
    {
      kind: 'tf',
      id: 't3-mt-3',
      prompt: 'A homomorphic mapped type (iterating over `keyof T`) preserves the `readonly` and `?` modifiers from the source type T.',
      answer: true,
      explanation:
        'When the iteration source is `keyof T` (not a fresh union), TypeScript copies the modifiers from T. That\'s why `{ [K in keyof T]: T[K] }` keeps optional/readonly from T, but `{ [K in \'a\' | \'b\']: string }` does not.',
    },
    {
      kind: 'type-eval',
      id: 't3-mt-4',
      prompt: 'What does `R` evaluate to?',
      code: `type T = { a?: string; b: number }
type R = { [K in keyof T]-?: T[K] }`,
      choices: [
        `{ a?: string; b: number }`,
        `{ a: string; b: number }`,
        `{ a: string | undefined; b: number }`,
        `{ a: string; b?: number }`,
      ],
      answer: 1,
      explanation:
        '`-?` removes the optional modifier from all properties. `a` was `string | undefined` (optional), it becomes `string`. `b` was already required and stays `number`.',
    },
    {
      kind: 'mc',
      id: 't3-mt-5',
      prompt: 'Which standard library utility type is equivalent to `{ [K in keyof T]?: T[K] }`?',
      choices: [`Required<T>`, `Readonly<T>`, `Partial<T>`, `Pick<T, K>`],
      answer: 2,
      explanation:
        '`Partial<T>` makes all properties optional: `type Partial<T> = { [P in keyof T]?: T[P] }`. `Required<T>` does the opposite, `Readonly<T>` adds `readonly`, and `Pick<T, K>` selects a subset of keys.',
    },
    {
      kind: 'type-eval',
      id: 't3-mt-6',
      prompt: 'What type does `R[\'name\']` have?',
      code: `type Model = { name: string; count: number }
type FormState<T> = { [K in keyof T]: { value: T[K]; error: string | null } }
type R = FormState<Model>`,
      choices: [
        `string`,
        `{ value: string; error: string | null }`,
        `{ value: string | number; error: string | null }`,
        `string | null`,
      ],
      answer: 1,
      explanation:
        'For key `\'name\'`, `T[K]` is `string`. The mapped value type is `{ value: string; error: string | null }`. Each key gets its own `value` type derived from the model.',
    },
  ],
}
