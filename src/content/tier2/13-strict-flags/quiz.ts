import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/13-strict-flags',
  questions: [
    {
      kind: 'mc',
      id: 't2-str-1',
      prompt: 'Which strict flag is responsible for making `null` and `undefined` distinct types that cannot be assigned to `string` or `number`?',
      choices: [
        'noImplicitAny',
        'strictNullChecks',
        'strictPropertyInitialization',
        'useUnknownInCatchVariables',
      ],
      answer: 1,
      explanation:
        '`strictNullChecks` is the flag that separates `null` and `undefined` from all other types. Without it, both are assignable everywhere — the source of countless runtime crashes.',
    },
    {
      kind: 'tf',
      id: 't2-str-2',
      prompt: 'With `noImplicitAny` enabled, a callback parameter like `n` in `[1,2,3].map(n => n * 2)` causes a TypeScript error because `n` has no explicit annotation.',
      answer: false,
      explanation:
        '`noImplicitAny` only fires when TypeScript *cannot infer* a type from context. Here, `.map()` is typed generically and provides context that `n` is `number`. No explicit annotation is needed — the error would only appear in function declarations where the parameter has no contextual type.',
    },
    {
      kind: 'type-eval',
      id: 't2-str-3',
      prompt: 'With `useUnknownInCatchVariables: true`, what is the type of `err` inside the catch block?',
      code: `try {
  JSON.parse('bad json')
} catch (err) {
  // what is the type of err here?
}`,
      choices: ['`any`', '`Error`', '`unknown`', '`never`'],
      answer: 2,
      explanation:
        'With `useUnknownInCatchVariables: true` (part of `strict`), catch variables are typed as `unknown`. You must narrow to a specific type (e.g., `instanceof Error`) before accessing any properties.',
    },
    {
      kind: 'mc',
      id: 't2-str-4',
      prompt: 'What is the recommended migration strategy for enabling `strict: true` on a large existing JavaScript/TypeScript codebase?',
      choices: [
        'Enable all strict flags at once and fix all errors in a single PR',
        'Enable flags one at a time in separate PRs, never removing one once added (the ratchet pattern)',
        'Add `// @ts-nocheck` to every file, then remove it file by file',
        'Create a separate `strict.tsconfig.json` and run it in parallel',
      ],
      answer: 1,
      explanation:
        'The ratchet pattern: enable one flag per sprint, fix the errors it surfaces, never remove a flag once enabled. This keeps the team\'s velocity manageable while steadily increasing strictness. Enabling all at once produces too many errors to fix in one cycle.',
    },
    {
      kind: 'mc',
      id: 't2-str-5',
      prompt: 'A class has a field `db: DatabaseConnection` that is only assigned inside an `init()` method, not in the constructor. `strictPropertyInitialization` will error. Which escape hatch is appropriate (use sparingly)?',
      choices: [
        'Annotate the field as `db?: DatabaseConnection`',
        'Use the definite assignment assertion: `db!: DatabaseConnection`',
        'Set `strict: false` to disable the check globally',
        'Move `db` to a separate file',
      ],
      answer: 1,
      explanation:
        'The `!` definite assignment assertion (`db!: DatabaseConnection`) tells TypeScript "I guarantee this is initialized before it is used, even though the constructor doesn\'t do it." Use it sparingly and only when you truly control the initialization order. Making the field optional (`db?`) changes the type semantics and requires null checks everywhere.',
    },
    {
      kind: 'tf',
      id: 't2-str-6',
      prompt: '`strict: true` in tsconfig is the same as explicitly listing all individual strict flags (`strictNullChecks`, `noImplicitAny`, etc.).',
      answer: true,
      explanation:
        '`strict: true` is a convenience umbrella that enables a set of individual flags. However, new flags may be added to the `strict` family in future TypeScript versions, so `strict: true` will enable them too when you upgrade — which is generally what you want.',
    },
  ],
}
