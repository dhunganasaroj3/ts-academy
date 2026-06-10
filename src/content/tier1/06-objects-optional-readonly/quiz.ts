import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/06-objects-optional-readonly',
  questions: [
    {
      kind: 'mc',
      id: 't1-oor-1',
      prompt: 'What is the type of `user.nickname` given this interface?',
      code: `interface User {
  name: string
  nickname?: string
}
declare const user: User`,
      choices: ['string', 'string | undefined', 'undefined', 'string | null'],
      answer: 1,
      explanation:
        'An optional property `nickname?: string` is equivalent to `nickname: string | undefined` — it may be a string or it may be absent (which reads as `undefined`). TypeScript widens the type to `string | undefined`.',
    },
    {
      kind: 'tf',
      id: 't1-oor-2',
      prompt: '`readonly` on an object property prevents the property from being changed at runtime (freezes the object).',
      answer: false,
      explanation:
        '`readonly` is purely a TypeScript compile-time check. The compiled JavaScript has no trace of it. If you need runtime immutability, use `Object.freeze()`.',
    },
    {
      kind: 'mc',
      id: 't1-oor-3',
      prompt: 'What is the key danger of using `{ [key: string]: string }` as a type?',
      choices: [
        'It prevents adding new keys at runtime',
        'TypeScript reports every property access as `string`, even for keys that do not exist',
        'It conflicts with `readonly`',
        'It only allows lowercase keys',
      ],
      answer: 1,
      explanation:
        'An index signature tells TypeScript every string key maps to `string`. So `obj["missing"]` is typed as `string`, not `string | undefined`, masking potential runtime `undefined` values.',
    },
    {
      kind: 'type-eval',
      id: 't1-oor-4',
      prompt: 'Does this assignment produce a type error?',
      code: `interface Config {
  readonly host: string
}
const cfg: Config = { host: 'localhost' }
cfg.host = 'prod.example.com'`,
      choices: [
        'No — readonly only applies to the original object literal',
        'Yes — cannot assign to a readonly property',
        'No — reassignment is fine if the new value is the same type',
        'Yes — but only in strict mode',
      ],
      answer: 1,
      explanation:
        '`readonly` prevents any reassignment after initialization, regardless of the new value\'s type. The error is "Cannot assign to \'host\' because it is a read-only property."',
    },
    {
      kind: 'mc',
      id: 't1-oor-5',
      prompt: 'What is the difference between `age?: number` and `age: number | undefined`?',
      choices: [
        'No difference — they are completely equivalent',
        '`age?: number` means the key may be absent; `age: number | undefined` means the key must be present (even if its value is undefined)',
        '`age: number | undefined` allows null; `age?: number` does not',
        '`age?: number` widens to `any`; `age: number | undefined` does not',
      ],
      answer: 1,
      explanation:
        'With `exactOptionalPropertyTypes` on, this distinction matters: `age?: number` lets you omit the key entirely; `age: number | undefined` requires the key to be present in the object literal, even if you set it to `undefined`. In practice, `?` is the usual choice for optional fields.',
    },
  ],
}
