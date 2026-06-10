import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier0/01-why-typescript',
  questions: [
    {
      kind: 'mc',
      id: 't0-wts-1',
      prompt: 'Which statement best describes the relationship between TypeScript and JavaScript?',
      choices: [
        'TypeScript replaces JavaScript and runs in browsers natively',
        'TypeScript is a superset of JavaScript — every JS file is valid TS',
        'TypeScript compiles to a different runtime than JavaScript',
        'TypeScript requires all variables to have explicit type annotations',
      ],
      answer: 1,
      explanation:
        'TypeScript is a strict superset of JavaScript: any valid JS file can be renamed to `.ts` and it compiles without changes. TypeScript adds optional syntax on top; the compiled output is plain JavaScript.',
    },
    {
      kind: 'tf',
      id: 't0-wts-2',
      prompt: 'TypeScript types are present in the code that executes in a browser or Node.js.',
      answer: false,
      explanation:
        'Types are erased during compilation. The output is plain JavaScript with no type information — browsers and Node.js never see the annotations. This is called "type erasure" and is covered in the next lesson.',
    },
    {
      kind: 'mc',
      id: 't0-wts-3',
      prompt: 'In JavaScript, accessing a mistyped property like `user.naem` instead of `user.name` causes what?',
      choices: [
        'A runtime crash immediately',
        'A compile error before the code runs',
        'Silent `undefined` — the bug may go unnoticed',
        'An automatic typo correction',
      ],
      answer: 2,
      explanation:
        'JavaScript returns `undefined` for any non-existent property access rather than throwing. The bug silently propagates (e.g. rendering "Hello, undefined!") until it surfaces as a visible symptom, often far from the root cause.',
    },
    {
      kind: 'type-eval',
      id: 't0-wts-4',
      prompt: 'What type does TypeScript infer for `count`?',
      code: `const count = 42`,
      choices: ['any', 'unknown', 'number', '42'],
      answer: 3,
      explanation:
        '`const` bindings assigned a literal number are inferred as the *literal type* `42`, not the broad `number`. TypeScript knows a `const` cannot be reassigned, so it keeps the most precise type. (With `let count = 42` the type would widen to `number`.)',
    },
    {
      kind: 'mc',
      id: 't0-wts-5',
      prompt: 'Which of the following is NOT one of the three main wins of TypeScript described in this lesson?',
      choices: [
        'Bugs caught at compile time',
        'Autocomplete and self-documentation',
        'Faster runtime execution',
        'Refactor safety',
      ],
      answer: 2,
      explanation:
        "TypeScript's three wins are: catching bugs before running the code, powering editor autocomplete, and making refactors safe. Runtime performance is unaffected — the compiled output is the same JavaScript, so there is no speed benefit or penalty.",
    },
    {
      kind: 'tf',
      id: 't0-wts-6',
      prompt: 'You must rewrite your entire JavaScript codebase before you can start using TypeScript.',
      answer: false,
      explanation:
        'TypeScript supports gradual adoption. You can rename individual files from `.js` to `.ts` one at a time, or even enable `"checkJs": true` to type-check `.js` files without renaming them. You control the pace and strictness.',
    },
  ],
}
