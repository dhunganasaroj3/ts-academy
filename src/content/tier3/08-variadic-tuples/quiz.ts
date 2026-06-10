import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/08-variadic-tuples',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-vt-1',
      prompt: 'What does `R` evaluate to?',
      code: `type Concat<A extends any[], B extends any[]> = [...A, ...B]
type R = Concat<[string, number], [boolean]>`,
      choices: [
        `(string | number | boolean)[]`,
        `[string, number, boolean]`,
        `[string | number, boolean]`,
        `never`,
      ],
      answer: 1,
      explanation:
        'Variadic tuple spreading concatenates the two tuples element-by-element, preserving each element\'s exact type and position. The result is the concrete tuple `[string, number, boolean]`.',
    },
    {
      kind: 'type-eval',
      id: 't3-vt-2',
      prompt: 'What does `R` evaluate to?',
      code: `type DropFirst<T extends any[]> =
  T extends [any, ...infer Rest] ? Rest : never
type R = DropFirst<[string, number, boolean]>`,
      choices: [
        `[string, number, boolean]`,
        `[number, boolean]`,
        `[string, number]`,
        `never`,
      ],
      answer: 1,
      explanation:
        '`[any, ...infer Rest]` matches the first element (discarded) and captures the remaining elements as `Rest`. For `[string, number, boolean]`, Rest is `[number, boolean]`.',
    },
    {
      kind: 'mc',
      id: 't3-vt-3',
      prompt: 'How many rest elements may a TypeScript tuple type have?',
      choices: [
        'Unlimited — any number of `...T` spreads',
        'At most one',
        'Exactly two (one leading, one trailing)',
        'None — rest elements are only allowed in function parameters',
      ],
      answer: 1,
      explanation:
        'A tuple type may contain at most one rest element (`...T`). It can appear at any position — leading, middle, or trailing — but there can only be one.',
    },
    {
      kind: 'type-eval',
      id: 't3-vt-4',
      prompt: 'What does `R` evaluate to?',
      code: `type Push<T extends any[], Item> = [...T, Item]
type R = Push<[1, 2], 3>`,
      choices: [`[1, 2, 3]`, `[3, 1, 2]`, `(1 | 2 | 3)[]`, `never`],
      answer: 0,
      explanation:
        '`[...T, Item]` spreads the existing tuple elements and appends Item at the end. `[...[ 1, 2 ], 3]` = `[1, 2, 3]`.',
    },
    {
      kind: 'tf',
      id: 't3-vt-5',
      prompt: 'Labeled tuple elements (e.g., `[key: string, value: number]`) change the types of the elements.',
      answer: false,
      explanation:
        'Labels are purely documentary — they appear in IDE hover tooltips and error messages but have no effect on the structural type. A labeled `[key: string, value: number]` is identical in type to the unlabeled `[string, number]`.',
    },
    {
      kind: 'mc',
      id: 't3-vt-6',
      prompt: 'What is the type of `rest` given `type F = (a: string, b: number, c: boolean) => void` and `type Rest = Parameters<F> extends [any, ...infer R] ? R : never`?',
      choices: [
        `[string, number, boolean]`,
        `[number, boolean]`,
        `[string, boolean]`,
        `never`,
      ],
      answer: 1,
      explanation:
        '`Parameters<F>` is `[string, number, boolean]`. Matching `[any, ...infer R]` discards the first element (`string`) and captures `R = [number, boolean]`.',
    },
  ],
}
