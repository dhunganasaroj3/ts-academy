import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/06-generics-constraints-defaults',
  questions: [
    {
      kind: 'mc',
      id: 't2-gc-1',
      prompt:
        'What does `T extends { name: string }` mean in a generic type parameter?',
      choices: [
        'T must be exactly `{ name: string }` — no extra properties allowed',
        'T must be assignable to `{ name: string }` — it must have at least a `name: string` property',
        'T extends the `name` property of the `string` type',
        '`T` and `{ name: string }` are treated as identical types',
      ],
      answer: 1,
      explanation:
        "Generic `extends` is a constraint, not exact-equality. `T extends { name: string }` means T must be *assignable to* `{ name: string }` — it must have at least that property, but may have others (structural typing). An object `{ name: 'Alice', id: 1 }` satisfies this constraint.",
    },
    {
      kind: 'type-eval',
      id: 't2-gc-2',
      prompt: 'What is the return type of `getProp(user, "name")`?',
      code: `function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
const user = { id: 1, name: 'Alice', active: true }
const result = getProp(user, 'name')`,
      choices: ['string | number | boolean', 'string', 'unknown', 'keyof typeof user'],
      answer: 1,
      explanation:
        "TypeScript infers `T = { id: number; name: string; active: boolean }` and `K = 'name'`. The return type `T[K]` evaluates to `T['name']` which is `string`.",
    },
    {
      kind: 'type-eval',
      id: 't2-gc-3',
      prompt: 'What is the type of `list` without an explicit type argument?',
      code: `function createList<T = string>(): T[] { return [] }
const list = createList()`,
      choices: ['unknown[]', 'never[]', 'string[]', 'any[]'],
      answer: 2,
      explanation:
        'When no type argument is provided, TypeScript uses the default: `T = string`. So `createList()` returns `string[]`.',
    },
    {
      kind: 'tf',
      id: 't2-gc-4',
      prompt:
        '`K extends keyof T` in a generic function prevents calling the function with a key that does not exist on the object.',
      answer: true,
      explanation:
        "`keyof T` is the union of all known property names of `T`. Constraining `K extends keyof T` means TypeScript will error if you pass a string that is not a property of the object. This is checked statically at compile time — no runtime overhead.",
    },
    {
      kind: 'mc',
      id: 't2-gc-5',
      prompt: 'Which constraint correctly models "T must be an object with at least an `id` field of type `string`"?',
      choices: [
        '`T extends object`',
        '`T extends { id: unknown }`',
        '`T extends { id: string }`',
        '`T extends Record<string, string>`',
      ],
      answer: 2,
      explanation:
        "`T extends { id: string }` means T must structurally have an `id` property of type `string`. `T extends object` says only 'must be an object' without the id check. `Record<string, string>` would require ALL values to be strings, not just `id`.",
    },
    {
      kind: 'mc',
      id: 't2-gc-6',
      prompt: 'Given `function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>`, what does `pick(user, ["name", "email"])` return?',
      choices: [
        'The full `user` object',
        'A new object with only the `name` and `email` properties, typed as `{ name: T["name"]; email: T["email"] }`',
        '`unknown` — TypeScript can\'t infer the shape of the result',
        '`Pick<T, "name" | "email">` which is equivalent to the full user type',
      ],
      answer: 1,
      explanation:
        '`K` is inferred as `"name" | "email"` from the keys array. `Pick<T, K>` then produces `{ name: T["name"]; email: T["email"] }` — exactly those two properties with their correct types from T.',
    },
  ],
}
