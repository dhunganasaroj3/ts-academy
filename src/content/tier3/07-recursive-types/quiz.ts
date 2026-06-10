import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/07-recursive-types',
  questions: [
    {
      kind: 'tf',
      id: 't3-rt-1',
      prompt: 'A TypeScript type alias is allowed to reference itself, enabling recursive types.',
      answer: true,
      explanation:
        'TypeScript supports recursive type aliases as long as the self-reference appears in a structural position (object property, array element, tuple element) — not in a position that would require immediate evaluation.',
    },
    {
      kind: 'type-eval',
      id: 't3-rt-2',
      prompt: 'What does `R` evaluate to?',
      code: `type Reverse<T extends any[]> =
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First]
    : []
type R = Reverse<[1, 2, 3]>`,
      choices: [`[1, 2, 3]`, `[3, 2, 1]`, `[2, 1, 3]`, `never`],
      answer: 1,
      explanation:
        'Step 1: head=1, rest=[2,3] → [...Reverse<[2,3]>, 1]. Step 2: head=2, rest=[3] → [...Reverse<[3]>, 2, 1]. Step 3: head=3, rest=[] → [...[], 3, 2, 1] = [3, 2, 1].',
    },
    {
      kind: 'mc',
      id: 't3-rt-3',
      prompt: 'What is the practical limit of recursive type instantiation in TypeScript?',
      choices: [
        'Exactly 10 levels',
        'Around 100 levels — deeper recursion causes an "instantiation is excessively deep" error',
        'There is no limit; TypeScript optimizes tail-recursive types',
        'Exactly 1000 levels',
      ],
      answer: 1,
      explanation:
        'TypeScript\'s type checker imposes an instantiation depth limit (approximately 100 recursive steps) to prevent infinite loops and excessive memory usage. Practical data structures like JSON trees rarely hit this limit.',
    },
    {
      kind: 'type-eval',
      id: 't3-rt-4',
      prompt: 'What does `L` evaluate to?',
      code: `type Length<T extends any[]> = T['length']
type L = Length<[string, number, boolean]>`,
      choices: [`number`, `3`, `[string, number, boolean]`, `never`],
      answer: 1,
      explanation:
        'For a tuple type, `T[\'length\']` gives the exact literal number type of the tuple length. `[string, number, boolean]` has 3 elements, so `L` is the literal type `3`.',
    },
    {
      kind: 'mc',
      id: 't3-rt-5',
      prompt: 'Which of these is a valid `JSONValue` type?',
      choices: [
        '`type JSONValue = string | number | boolean | null | Date`',
        '`type JSONValue = string | number | boolean | null | JSONValue[] | { [k: string]: JSONValue }`',
        '`type JSONValue = string | number | JSONValue<string>`',
        '`type JSONValue = unknown`',
      ],
      answer: 1,
      explanation:
        'JSON supports strings, numbers, booleans, null, arrays of JSON values, and objects with string keys mapping to JSON values. `Date` is not valid JSON (serializes to a string). Option B correctly captures all valid JSON shapes.',
    },
    {
      kind: 'tf',
      id: 't3-rt-6',
      prompt: 'A `DeepPartial<T>` must recurse into arrays as well as objects to correctly handle nested array values.',
      answer: false,
      explanation:
        'It depends on the intended behavior. A common `DeepPartial<T>` only recurses into objects: `T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T`. Arrays are objects too (so their elements get processed if you use `T extends object`), but you may want to keep arrays intact. The "correct" approach depends on the use case.',
    },
  ],
}
