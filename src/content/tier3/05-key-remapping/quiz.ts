import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/05-key-remapping',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-kr-1',
      prompt: 'What does `R` evaluate to?',
      code: `type R = {
  [K in 'a' | 'b' | 'c' as K extends 'b' ? never : K]: string
}`,
      choices: [
        `{ a: string; b: string; c: string }`,
        `{ a: string; c: string }`,
        `{ b: string }`,
        `never`,
      ],
      answer: 1,
      explanation:
        'When the `as` clause returns `never` for key `\'b\'`, that key is dropped. Keys `\'a\'` and `\'c\'` pass through, each with value type `string`.',
    },
    {
      kind: 'type-eval',
      id: 't3-kr-2',
      prompt: 'What does `R` evaluate to?',
      code: `type R = {
  [K in 'name' | 'age' as \`get\${Capitalize<K>}\`]: string
}`,
      choices: [
        `{ name: string; age: string }`,
        `{ getName: string; getAge: string }`,
        `{ GetName: string; GetAge: string }`,
        `{ 'get name': string; 'get age': string }`,
      ],
      answer: 1,
      explanation:
        '`Capitalize<\'name\'>` → `\'Name\'`, so the template literal produces `\'getName\'`. Similarly `\'age\'` → `\'getAge\'`.',
    },
    {
      kind: 'mc',
      id: 't3-kr-3',
      prompt: 'Why is `string & K` used instead of just `K` when applying `Capitalize` in an `as` clause?',
      choices: [
        '`string & K` is faster to evaluate than `K` alone',
        'K in `keyof T` can be `string | number | symbol`; `Capitalize` only accepts `string`, so `string & K` narrows K to only the string keys',
        '`K` alone would cause an infinite loop in recursive types',
        'It prevents homomorphic mapping from preserving modifiers',
      ],
      answer: 1,
      explanation:
        '`keyof T` includes number and symbol keys as well as string keys. `Capitalize<K>` only accepts `string`-constrained types. Intersecting with `string` (`string & K`) filters K to only string keys, satisfying `Capitalize`\'s constraint.',
    },
    {
      kind: 'type-eval',
      id: 't3-kr-4',
      prompt: 'What does `R` evaluate to?',
      code: `type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K]
}
type R = PickByValue<{ id: number; name: string; active: boolean }, string>`,
      choices: [
        `{ id: number; name: string; active: boolean }`,
        `{ name: string }`,
        `string`,
        `never`,
      ],
      answer: 1,
      explanation:
        'Only `name` has value type `string`. `id` (number) and `active` (boolean) do not extend `string`, so their keys map to `never` and are dropped.',
    },
    {
      kind: 'tf',
      id: 't3-kr-5',
      prompt: 'Returning `never` from the `as` clause of a mapped type removes that key from the resulting type.',
      answer: true,
      explanation:
        'Yes — when the `as` expression evaluates to `never` for a particular key K, TypeScript omits that key entirely from the resulting object type. This is the mechanism behind `PickByValue` and other key-filtering utilities.',
    },
    {
      kind: 'mc',
      id: 't3-kr-6',
      prompt: 'Which of these correctly generates `{ onClick: Handler; onFocus: Handler }` from `{ click: Handler; focus: Handler }`?',
      choices: [
        '`{ [K in keyof T]: T[K] }`',
        '`{ [K in keyof T as K extends string ? `on${K}` : never]: T[K] }`',
        '`{ [K in keyof T as `on${Capitalize<string & K>}`]: T[K] }`',
        '`{ [K in keyof T as Capitalize<K>]: T[K] }`',
      ],
      answer: 2,
      explanation:
        'Option C uses `Capitalize` to uppercase the first letter AND prefixes with `on`, producing `onClick` and `onFocus`. Option B would produce `onclick`/`onfocus` (no capitalize). Option D would produce `Click`/`Focus` with no `on` prefix.',
    },
  ],
}
