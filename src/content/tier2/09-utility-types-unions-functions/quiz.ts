import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/09-utility-types-unions-functions',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-utf-1',
      prompt: 'What does `T` evaluate to?',
      code: `type Status = 'idle' | 'loading' | 'success' | 'error'
type T = Exclude<Status, 'idle' | 'loading'>`,
      choices: [
        `'idle' | 'loading'`,
        `'success' | 'error'`,
        `'idle' | 'loading' | 'success' | 'error'`,
        `never`,
      ],
      answer: 1,
      explanation:
        "`Exclude<T, U>` removes union members assignable to `U`. Removing `'idle'` and `'loading'` from the four-member union leaves `'success' | 'error'`.",
    },
    {
      kind: 'type-eval',
      id: 't2-utf-2',
      prompt: 'What does `P` evaluate to?',
      code: `declare function save(id: number, data: { title: string }): void
type P = Parameters<typeof save>`,
      choices: [
        `[number, { title: string }]`,
        `{ id: number; data: { title: string } }`,
        `number | { title: string }`,
        `void`,
      ],
      answer: 0,
      explanation:
        '`Parameters<F>` produces a tuple of the function\'s parameter types in declaration order. The function takes `(id: number, data: { title: string })`, so the result is `[number, { title: string }]`.',
    },
    {
      kind: 'type-eval',
      id: 't2-utf-3',
      prompt: 'What does `R` evaluate to?',
      code: `type R = Awaited<Promise<Promise<string>>>`,
      choices: [`Promise<string>`, `Promise<Promise<string>>`, `string`, `unknown`],
      answer: 2,
      explanation:
        '`Awaited` recursively unwraps `Promise` wrappers. `Promise<Promise<string>>` unwraps to `Promise<string>`, which unwraps again to `string`.',
    },
    {
      kind: 'mc',
      id: 't2-utf-4',
      prompt: 'You have `type MaybeId = number | null | undefined`. Which utility type produces `number`?',
      choices: [
        'Exclude<MaybeId, null>',
        'NonNullable<MaybeId>',
        'Extract<MaybeId, number>',
        'Both NonNullable<MaybeId> and Extract<MaybeId, number> produce number',
      ],
      answer: 3,
      explanation:
        '`NonNullable<MaybeId>` removes `null` and `undefined`, leaving `number`. `Extract<MaybeId, number>` keeps only members assignable to `number`, which is also `number`. Both produce the same result here, though their general semantics differ.',
    },
    {
      kind: 'tf',
      id: 't2-utf-5',
      prompt: '`ReturnType<typeof fn>` and `InstanceType<typeof Cls>` serve the same purpose — one for functions, one for classes.',
      answer: false,
      explanation:
        '`ReturnType<F>` extracts the return type of a *function* (what calling it produces). `InstanceType<C>` extracts the *instance* type of a *constructor/class* (what `new C()` produces). They are analogous but not the same.',
    },
    {
      kind: 'type-eval',
      id: 't2-utf-6',
      prompt: 'What does `CartAction` evaluate to?',
      code: `type AppAction =
  | { type: 'cart/add' }
  | { type: 'cart/clear' }
  | { type: 'user/login' }
type CartAction = Extract<AppAction, { type: \`cart/\${string}\` }>`,
      choices: [
        `{ type: 'cart/add' } | { type: 'cart/clear' }`,
        `{ type: 'user/login' }`,
        `AppAction`,
        `never`,
      ],
      answer: 0,
      explanation:
        "`Extract` keeps only union members assignable to `{ type: \\`cart/${string}\\` }`. Both `'cart/add'` and `'cart/clear'` match the `cart/` prefix, so both are kept. `'user/login'` does not match and is excluded.",
    },
  ],
}
