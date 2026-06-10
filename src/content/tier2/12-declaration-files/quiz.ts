import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/12-declaration-files',
  questions: [
    {
      kind: 'mc',
      id: 't2-dts-1',
      prompt: 'What does a `.d.ts` file contain?',
      choices: [
        'Compiled JavaScript output from TypeScript source',
        'Only type declarations — no executable runtime code',
        'Source maps linking compiled JS back to TypeScript',
        'Both type declarations and JavaScript implementations',
      ],
      answer: 1,
      explanation:
        'A `.d.ts` declaration file contains only type information. Every statement uses `declare` to signal "this exists at runtime elsewhere." The file itself produces no JavaScript output when compiled.',
    },
    {
      kind: 'mc',
      id: 't2-dts-2',
      prompt: 'You\'re using a legacy npm package `old-utils` that has no TypeScript types and no `@types/old-utils` package. What is the correct approach to add types for it?',
      choices: [
        'Cast every import from it to `any`',
        'Write a `declare module \'old-utils\' { ... }` block in a `.d.ts` file',
        'Switch to a different package that has types',
        'Add `@ts-ignore` before every import statement',
      ],
      answer: 1,
      explanation:
        '`declare module \'pkg-name\' { ... }` is an ambient module declaration — it gives TypeScript the shape of a module it has no other information about. This is the standard approach for untyped libraries without a `@types/*` package.',
    },
    {
      kind: 'tf',
      id: 't2-dts-3',
      prompt: 'TypeScript automatically discovers `@types/*` packages in `node_modules/@types/` without any tsconfig changes.',
      answer: true,
      explanation:
        'By default, TypeScript automatically includes all packages found under `node_modules/@types/`. You only need to configure `types` or `typeRoots` in tsconfig.json if you want to restrict which `@types` packages are included.',
    },
    {
      kind: 'mc',
      id: 't2-dts-4',
      prompt: 'The playground in this app uses `Expect<Equal<X, Y>>` in exercise test code without any import. How is this possible?',
      choices: [
        'TypeScript includes these types in its standard library by default',
        'They are declared globally via a `declare global` block in an ambient `.d.ts` file included in the tsconfig',
        'The browser injects them as globals at runtime',
        'They are re-exported from every exercise file automatically',
      ],
      answer: 1,
      explanation:
        'The app ships a `.d.ts` file with a `declare global { ... }` block that puts `Expect`, `Equal`, and `NotEqual` in global scope for the whole TypeScript program. This is the same mechanism `@types/jest` uses to make `describe` and `it` globally available in test files.',
    },
    {
      kind: 'type-eval',
      id: 't2-dts-5',
      prompt: 'Given this declaration, what is the type of `VERSION`?',
      code: `declare const VERSION: string`,
      choices: ['`string`', '`"string"`', '`any`', '`unknown`'],
      answer: 0,
      explanation:
        '`declare const VERSION: string` tells TypeScript that `VERSION` is a constant of type `string`. The `declare` keyword means "this exists at runtime, trust the annotation." So the type is `string`.',
    },
  ],
}
