import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/02-discriminated-unions',
  questions: [
    {
      kind: 'mc',
      id: 't2-du-1',
      prompt:
        'What makes a property a valid discriminant for a discriminated union?',
      choices: [
        'It must be named `type` or `kind` — TypeScript requires one of those names',
        'It must be a literal type and each union member must have a different literal value for it',
        'It must be `readonly` so it cannot change at runtime',
        'It must appear as the first property in each member',
      ],
      answer: 1,
      explanation:
        'TypeScript narrows discriminated unions by checking the value of a shared property. Any property name works as long as each union member carries a unique literal type for it. The names `type` and `kind` are only conventions.',
    },
    {
      kind: 'type-eval',
      id: 't2-du-2',
      prompt:
        'Inside the `case "success":` branch, what is the type of `state`?',
      code: `type State<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }

declare const state: State<number[]>
switch (state.status) {
  case 'success':
    // typeof state here?
    break
}`,
      choices: [
        'State<number[]>',
        '{ status: "success"; data: number[] }',
        '{ status: "success"; data: number[] } | { status: "error"; error: string }',
        '{ data: number[] }',
      ],
      answer: 1,
      explanation:
        "Inside `case 'success':`, TypeScript's control-flow analysis has narrowed `state` to the one member whose `status` is `'success'`. The other three members are eliminated, so `data` is available as `number[]`.",
    },
    {
      kind: 'tf',
      id: 't2-du-3',
      prompt:
        'In a `switch` over a discriminated union\'s discriminant, TypeScript will error at compile time if you forget to handle a new member you added to the union.',
      answer: false,
      explanation:
        "TypeScript does NOT automatically error when you add a new union member and forget to handle it in a `switch` — unless you add an exhaustiveness check. The pattern is: add a `default` branch with `const _: never = discriminant`. Without that sentinel, the compiler won't flag missing cases.",
    },
    {
      kind: 'mc',
      id: 't2-du-4',
      prompt:
        'Which of these models "impossible states unrepresentable" correctly for an async fetch?',
      choices: [
        '`{ isLoading: boolean; data?: string[]; error?: Error }`',
        '`{ loading: true } | { data: string[] } | { error: Error }`',
        '`{ status: "loading" } | { status: "success"; data: string[] } | { status: "error"; error: Error }`',
        '`{ state: string; payload: unknown }`',
      ],
      answer: 2,
      explanation:
        'The discriminated union (option C) ensures you can never simultaneously have `data` and `error`, or have `data` without `status: "success"`. Option A allows incoherent combinations like `isLoading: true` with `data` already set. Option B has no discriminant — `data` and `error` could both be present.',
    },
    {
      kind: 'mc',
      id: 't2-du-5',
      prompt:
        'What is the purpose of the exhaustiveness check pattern `const _exhaustive: never = x` in a `default` branch?',
      choices: [
        'It causes a runtime error if an unhandled case is reached',
        'It tells TypeScript that `x` is `never` at that point — if a case is missing, `x` would still have a type, making the assignment a compile error',
        'It is a no-op — just documentation for the next developer',
        'It makes the `switch` return `never` so the function infers a `never` return type',
      ],
      answer: 1,
      explanation:
        "After handling every case in a `switch`, the discriminant's type should be `never` (it can't be any remaining value). Assigning it to a `never`-typed variable verifies this. If you later add a union member without handling it, TypeScript sees the variable would receive that new type — which isn't `never` — and flags it as an error.",
    },
    {
      kind: 'type-eval',
      id: 't2-du-6',
      prompt: 'What is the type of `action.item` inside the first `case`?',
      code: `type CartAction =
  | { type: 'cart/addItem'; item: { id: string; price: number } }
  | { type: 'cart/removeItem'; itemId: string }

declare const action: CartAction
if (action.type === 'cart/addItem') {
  // typeof action.item?
}`,
      choices: [
        '{ id: string; price: number } | undefined',
        '{ id: string; price: number }',
        'unknown',
        '{ id: string; price: number } | never',
      ],
      answer: 1,
      explanation:
        "After narrowing with `action.type === 'cart/addItem'`, TypeScript knows `action` is exactly the first member of the union. `item` is always present (not optional) on that member, so its type is `{ id: string; price: number }` — no `undefined`.",
    },
  ],
}
