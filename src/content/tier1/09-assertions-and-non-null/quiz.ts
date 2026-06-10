import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/09-assertions-and-non-null',
  questions: [
    {
      kind: 'mc',
      id: 't1-ann-1',
      prompt: 'What does the non-null assertion `!` actually do at runtime?',
      choices: [
        'It throws an error if the value is null or undefined',
        'It converts null to undefined',
        'Nothing — it is erased by the TypeScript compiler; the JavaScript is unchanged',
        'It wraps the value in a try/catch',
      ],
      answer: 2,
      explanation:
        '`!` is purely a compile-time signal. TypeScript removes it when generating JavaScript. If the value is actually `null` at runtime, you get a normal JavaScript `TypeError` — TypeScript will not protect you.',
    },
    {
      kind: 'type-eval',
      id: 't1-ann-2',
      prompt: 'What is the type of `theme.brand` after this?',
      code: `const theme = { brand: '#1DA1F2', size: 16 } as const`,
      choices: ['string', '#1DA1F2', 'readonly string', 'unknown'],
      answer: 1,
      explanation:
        '`as const` freezes every property at its literal type. So `theme.brand` is the literal type `\'#1DA1F2\'`, not the widened `string`. The property is also `readonly`.',
    },
    {
      kind: 'tf',
      id: 't1-ann-3',
      prompt: 'You can use `as` to assert a `number` directly to `string` without going through `unknown`.',
      answer: false,
      explanation:
        'TypeScript requires sufficient type overlap for `as` to work. `number` and `string` have no overlap, so `42 as string` is an error. The workaround — `42 as unknown as string` — compiles but is almost always a bug.',
    },
    {
      kind: 'mc',
      id: 't1-ann-4',
      prompt: 'Which approach is safest for handling `document.querySelector(".app")` that might be null?',
      choices: [
        '`const el = document.querySelector(".app")!`',
        '`const el = document.querySelector(".app") as HTMLElement`',
        '`const el = document.querySelector(".app"); if (el instanceof HTMLElement) { /* use el */ }`',
        '`const el: HTMLElement = document.querySelector(".app")`',
      ],
      answer: 2,
      explanation:
        'An `instanceof` check actually verifies the type at runtime, so the narrowed branch is genuinely safe. Both `!` and `as HTMLElement` are compile-time-only promises that will crash with a TypeError if the element doesn\'t exist.',
    },
    {
      kind: 'type-eval',
      id: 't1-ann-5',
      prompt: 'What is the type of `sizes` in this `as const` object?',
      code: `const config = { sizes: [4, 8, 16] } as const`,
      choices: [
        'number[]',
        'readonly number[]',
        'readonly [4, 8, 16]',
        '[number, number, number]',
      ],
      answer: 2,
      explanation:
        '`as const` makes arrays into `readonly` tuples with literal element types. So `config.sizes` is `readonly [4, 8, 16]`, not `number[]` or even `readonly number[]`.',
    },
  ],
}
