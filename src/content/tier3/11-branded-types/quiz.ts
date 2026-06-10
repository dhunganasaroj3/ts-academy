import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/11-branded-types',
  questions: [
    {
      kind: 'mc',
      id: 't3-bt-1',
      prompt: 'Why does TypeScript\'s structural typing fail to distinguish `UserId` and `ProductId` when both are defined as `type UserId = string` and `type ProductId = string`?',
      choices: [
        'TypeScript treats type aliases as transparent — they have the same structure (string), so they are interchangeable',
        'You need to use `interface` instead of `type` for ID types',
        'TypeScript would distinguish them if you added methods',
        'Aliases of primitives always produce `any`',
      ],
      answer: 0,
      explanation:
        'TypeScript checks types by their *structure*, not by name. Both `UserId` and `ProductId` are aliases for `string`, so they have identical structure and are interchangeable. Branding adds a phantom structural property that makes them structurally distinct.',
    },
    {
      kind: 'type-eval',
      id: 't3-bt-2',
      prompt: 'Given the Brand helper, what is the type of `uid`?',
      code: `type Brand<T, B extends string> = T & { readonly __brand: B }
type UserId = Brand<string, 'UserId'>
const uid = 'u-1' as UserId`,
      choices: [
        `string`,
        `{ __brand: 'UserId' }`,
        `string & { readonly __brand: 'UserId' }`,
        `'UserId'`,
      ],
      answer: 2,
      explanation:
        '`Brand<string, \'UserId\'>` expands to `string & { readonly __brand: \'UserId\' }`. The `as UserId` assertion widens the raw string to this branded type.',
    },
    {
      kind: 'tf',
      id: 't3-bt-3',
      prompt: 'The `__brand` property in a branded type actually exists on the JavaScript object at runtime.',
      answer: false,
      explanation:
        'The `__brand` property is a *phantom* — it exists only in the type system. TypeScript uses an intersection with `{ __brand: B }` purely as a compile-time marker. The runtime value is still just a plain string (or number, etc.).',
    },
    {
      kind: 'mc',
      id: 't3-bt-4',
      prompt: 'What is the purpose of a "constructor function" like `function makeUserId(s: string): UserId { return s as UserId }`?',
      choices: [
        'To validate that s is a valid UUID before returning',
        'To contain the single `as UserId` type assertion — the trust boundary — so the rest of the codebase never needs to cast raw strings',
        'To add the __brand property to the string at runtime',
        'To prevent the string from being garbage collected',
      ],
      answer: 1,
      explanation:
        'The constructor function is the "trust boundary": the only place where you assert `as UserId`. All other code receives `UserId` values only from this function (or a validation step). The runtime string has no `__brand` property — the type system just pretends it does.',
    },
    {
      kind: 'mc',
      id: 't3-bt-5',
      prompt: 'Which scenario is the BEST use case for branded types?',
      choices: [
        'A `displayName: string` that is shown in a UI tooltip',
        'An `index: number` for array element access',
        'A `userId: string` passed through 10 API layers where mixing it up with `postId` would cause data corruption',
        'A `count: number` that tracks how many retries happened',
      ],
      answer: 2,
      explanation:
        'Branded types add ergonomic friction. The value is highest where mixing up IDs causes real damage (data corruption, wrong records). Display strings and internal counters carry much lower risk and the friction is not worth it.',
    },
    {
      kind: 'type-eval',
      id: 't3-bt-6',
      prompt: 'Are `Dollars` and `Euros` assignable to each other?',
      code: `type Brand<T, B extends string> = T & { readonly __brand: B }
type Dollars = Brand<number, 'Dollars'>
type Euros   = Brand<number, 'Euros'>
declare const d: Dollars
const e: Euros = d`,
      choices: [
        'Yes — both are branded numbers with the same underlying type',
        'No — the `__brand` property differs (`\'Dollars\'` vs `\'Euros\'`), making them structurally distinct',
        'Yes — numbers are always assignable to other numbers',
        'No — branded types are never assignable to anything',
      ],
      answer: 1,
      explanation:
        '`Dollars` is `number & { __brand: \'Dollars\' }` and `Euros` is `number & { __brand: \'Euros\' }`. The literal `\'Dollars\'` is not assignable to `\'Euros\'`, so `Dollars` is not assignable to `Euros` — the brand works!',
    },
  ],
}
