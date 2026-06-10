import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/01-conditional-types',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-ct-1',
      prompt: 'What does `R` evaluate to?',
      code: `type IsArray<T> = T extends any[] ? 'yes' : 'no'
type R = IsArray<string[]>`,
      choices: [`'yes'`, `'no'`, `boolean`, `string`],
      answer: 0,
      explanation:
        '`string[]` is assignable to `any[]`, so the "then" branch `\'yes\'` is taken.',
    },
    {
      kind: 'type-eval',
      id: 't3-ct-2',
      prompt: 'What does `R` evaluate to?',
      code: `type NonNullable<T> = T extends null | undefined ? never : T
type R = NonNullable<string | null>`,
      choices: [
        `string | null`,
        `string`,
        `never`,
        `string | never`,
      ],
      answer: 1,
      explanation:
        'When a conditional type receives a union, it distributes over each member. `string extends null | undefined` is false → `string`. `null extends null | undefined` is true → `never`. The union `string | never` simplifies to `string`.',
    },
    {
      kind: 'mc',
      id: 't3-ct-3',
      prompt: 'What is the key difference between a generic constraint (`T extends U`) and a conditional type (`T extends U ? X : Y`)?',
      choices: [
        'They are identical — both enforce that T must be assignable to U',
        'A constraint enforces a requirement at the call site; a conditional adapts the output type based on whether T matches U',
        'A conditional type always produces `never` when T does not match',
        'Constraints only work on function parameters; conditionals only work on type aliases',
      ],
      answer: 1,
      explanation:
        'A constraint on a type parameter is a requirement — passing the wrong type is a compile error. A conditional type is a branch — T may or may not extend U, and the result type reflects that decision.',
    },
    {
      kind: 'type-eval',
      id: 't3-ct-4',
      prompt: 'What does `R` evaluate to?',
      code: `type TypeName<T> =
  T extends string  ? 'string'  :
  T extends number  ? 'number'  :
  'other'
type R = TypeName<true>`,
      choices: [`'string'`, `'number'`, `'other'`, `boolean`],
      answer: 2,
      explanation:
        '`true` is not assignable to `string` or `number`, so both branches are skipped and `\'other\'` is returned.',
    },
    {
      kind: 'tf',
      id: 't3-ct-5',
      prompt: 'The standard library `NonNullable<T>` is implemented as a conditional type.',
      answer: true,
      explanation:
        'Yes: `type NonNullable<T> = T extends null | undefined ? never : T`. It filters out null and undefined by returning `never` for them, which collapses out of unions.',
    },
    {
      kind: 'mc',
      id: 't3-ct-6',
      prompt: 'Why might you prefer a conditional return type over two separate function overloads?',
      choices: [
        'Conditional types run faster at runtime',
        'Overloads are not allowed in TypeScript generics',
        'A single generic signature with a conditional return type is less repetitive and automatically handles all combinations',
        'Conditional return types bypass strict mode checks',
      ],
      answer: 2,
      explanation:
        'Overloads duplicate parameter types and require maintenance every time a new variant is added. A conditional return type like `T extends string ? string[] : string[][]` encodes the mapping in one place and scales automatically.',
    },
  ],
}
