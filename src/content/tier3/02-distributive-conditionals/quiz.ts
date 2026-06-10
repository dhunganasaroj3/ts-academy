import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/02-distributive-conditionals',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-dc-1',
      prompt: 'What does `R` evaluate to?',
      code: `type Exclude<T, U> = T extends U ? never : T
type R = Exclude<'a' | 'b' | 'c', 'b'>`,
      choices: [`'a' | 'c'`, `'b'`, `never`, `'a' | 'b' | 'c'`],
      answer: 0,
      explanation:
        'Distribution maps each member: `\'a\' → \'a\'`, `\'b\' → never`, `\'c\' → \'c\'`. The `never` disappears from the union, leaving `\'a\' | \'c\'`.',
    },
    {
      kind: 'type-eval',
      id: 't3-dc-2',
      prompt: 'What does `R` evaluate to?',
      code: `type IsString<T> = T extends string ? true : false
type R = IsString<never>`,
      choices: [`true`, `false`, `never`, `boolean`],
      answer: 2,
      explanation:
        '`never` is an empty union — there are no members to distribute over. The result is also `never`, not `false`. To check for `never`, wrap T: `[T] extends [never] ? true : false`.',
    },
    {
      kind: 'mc',
      id: 't3-dc-3',
      prompt: 'How do you disable distributivity so a conditional evaluates the union as a whole?',
      choices: [
        'Use `T & never` to prevent distribution',
        'Wrap both sides in a tuple: `[T] extends [U]`',
        'Add `readonly` before T',
        'Distribution cannot be disabled in TypeScript',
      ],
      answer: 1,
      explanation:
        'Wrapping T in a one-element tuple `[T]` makes it no longer a "naked" type parameter — TypeScript only distributes over naked type params. `[T] extends [U]` compares the whole tuple at once.',
    },
    {
      kind: 'type-eval',
      id: 't3-dc-4',
      prompt: 'What does `R` evaluate to?',
      code: `type NoArrays<T> = T extends any[] ? never : T
type R = NoArrays<string | number[] | boolean>`,
      choices: [
        `string | boolean`,
        `string | number[] | boolean`,
        `never`,
        `boolean`,
      ],
      answer: 0,
      explanation:
        '`string` is not an array → kept. `number[]` is an array → `never`. `boolean` is not an array → kept. Union: `string | never | boolean` = `string | boolean`.',
    },
    {
      kind: 'tf',
      id: 't3-dc-5',
      prompt: 'The standard library `Exclude<T, U>` is a distributive conditional type.',
      answer: true,
      explanation:
        '`type Exclude<T, U> = T extends U ? never : T` — T is a naked type parameter, so it distributes over union members, filtering out those that match U.',
    },
    {
      kind: 'type-eval',
      id: 't3-dc-6',
      prompt: 'What does `R` evaluate to?',
      code: `type IsNever<T> = [T] extends [never] ? true : false
type R = IsNever<string | never>`,
      choices: [`true`, `false`, `never`, `boolean`],
      answer: 1,
      explanation:
        '`string | never` simplifies to `string` before the type is evaluated. `[string] extends [never]` is false, so the result is `false`.',
    },
  ],
}
