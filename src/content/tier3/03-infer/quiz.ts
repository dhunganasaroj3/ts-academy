import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/03-infer',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-inf-1',
      prompt: 'What does `R` evaluate to?',
      code: `type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never
type R = ReturnOf<(x: string) => number[]>`,
      choices: [`number[]`, `string`, `never`, `any[]`],
      answer: 0,
      explanation:
        'The function matches the pattern. `infer R` captures the return type, which is `number[]`.',
    },
    {
      kind: 'type-eval',
      id: 't3-inf-2',
      prompt: 'What does `R` evaluate to?',
      code: `type MyAwaited<T> =
  T extends Promise<infer V> ? MyAwaited<V> : T
type R = MyAwaited<Promise<Promise<string>>>`,
      choices: [`Promise<string>`, `string`, `Promise<Promise<string>>`, `never`],
      answer: 1,
      explanation:
        'First pass: `Promise<Promise<string>> extends Promise<infer V>` → V = `Promise<string>`, recurse. Second pass: `Promise<string> extends Promise<infer V>` → V = `string`, recurse. Third pass: `string` is not a Promise → return `string`.',
    },
    {
      kind: 'mc',
      id: 't3-inf-3',
      prompt: 'Where can `infer` be used?',
      choices: [
        'Only in the return type position of a function conditional',
        'Only at the top level of a type alias',
        'Inside the `extends` clause of a conditional type, in any structural position (return, parameter, array element, tuple, Promise, etc.)',
        'Only inside mapped types',
      ],
      answer: 2,
      explanation:
        '`infer` is valid inside the `extends` clause of a conditional type and can appear in any structural position — return type, parameters, array element, tuple slots, Promise values, and more.',
    },
    {
      kind: 'type-eval',
      id: 't3-inf-4',
      prompt: 'What does `R` evaluate to?',
      code: `type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never
type R = First<[]>`,
      choices: [`undefined`, `never`, `unknown`, `any`],
      answer: 1,
      explanation:
        'An empty tuple `[]` does not match `[infer F, ...any[]]` because there is no first element to capture, so the `else` branch `never` is returned.',
    },
    {
      kind: 'tf',
      id: 't3-inf-5',
      prompt: '`infer R extends string` (TypeScript 4.7+) will match the conditional only if the captured type R is assignable to string.',
      answer: true,
      explanation:
        'Adding a constraint directly to the `infer` variable (`infer R extends string`) short-circuits the match: if the captured type is not assignable to `string`, the condition is treated as false and the `else` branch runs.',
    },
    {
      kind: 'mc',
      id: 't3-inf-6',
      prompt: 'Which standard library utility types are implemented using `infer`?',
      choices: [
        '`Partial<T>` and `Readonly<T>`',
        '`ReturnType<T>`, `Parameters<T>`, and `Awaited<T>`',
        '`Record<K, V>` and `Pick<T, K>`',
        '`Exclude<T, U>` and `Extract<T, U>`',
      ],
      answer: 1,
      explanation:
        '`ReturnType`, `Parameters`, and `Awaited` all use `infer` to extract inner types from function or Promise shapes. `Partial`/`Readonly` use mapped types; `Record`/`Pick` use keyof/mapped types; `Exclude`/`Extract` use distributive conditionals without `infer`.',
    },
  ],
}
