import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: 'tier0',
  title: 'Tier 0 Exam — Setup & Mindset',
  ask: 10,
  passPct: 80,
  questions: [
    // ── Lesson 01: Why TypeScript? ─────────────────────────────────────────
    {
      kind: 'mc',
      id: 't0-exam-1',
      prompt: 'Which statement correctly describes TypeScript\'s relationship to JavaScript?',
      choices: [
        'TypeScript is a separate language that compiles to a different runtime',
        'TypeScript is a superset of JavaScript — any valid JS is valid TS',
        'TypeScript replaces JavaScript entirely in modern browsers',
        'TypeScript requires all variables to have explicit type annotations',
      ],
      answer: 1,
      explanation:
        'TypeScript is a strict superset: every valid JavaScript file is already a valid TypeScript file. You add types on top; the compiled output is plain JavaScript that any runtime can execute.',
    },
    {
      kind: 'tf',
      id: 't0-exam-2',
      prompt: 'In JavaScript, accessing `obj.mispelledProp` silently returns `undefined` at runtime with no error.',
      answer: true,
      explanation:
        'JavaScript returns `undefined` for any non-existent property rather than throwing. TypeScript catches these typos at compile time by tracking the known shape of each object.',
    },
    {
      kind: 'mc',
      id: 't0-exam-3',
      prompt: 'Which of these is NOT one of the three main benefits of TypeScript?',
      choices: [
        'Bugs caught at compile time instead of runtime',
        'Autocomplete powered by type information',
        'Faster JavaScript execution speed',
        'Safe, confident refactoring across large codebases',
      ],
      answer: 2,
      explanation:
        'TypeScript types are erased before the code runs, so they have zero runtime impact. Execution speed is unchanged. The three core wins are: early bug detection, editor autocomplete/documentation, and refactor safety.',
    },
    {
      kind: 'type-eval',
      id: 't0-exam-4',
      prompt: 'What type does TypeScript infer for `x`?',
      code: `const x = 'hello'`,
      choices: ['string', "'hello'", 'any', 'unknown'],
      answer: 1,
      explanation:
        "`const` bindings assigned a string literal are inferred as the *literal type* — `'hello'`, not the broad `string`. TypeScript knows a `const` can never be reassigned, so keeping the precise literal type is safe and more useful.",
    },
    {
      kind: 'tf',
      id: 't0-exam-5',
      prompt: 'You must migrate all JavaScript files in a project to TypeScript at once before you can use TypeScript at all.',
      answer: false,
      explanation:
        'TypeScript supports gradual adoption. You can rename one file to `.ts`, fix its errors, and leave all other files as `.js`. You can even keep `.js` files and opt in to type-checking them with `"checkJs": true` in tsconfig.',
    },
    // ── Lesson 02: Type Erasure ────────────────────────────────────────────
    {
      kind: 'tf',
      id: 't0-exam-6',
      prompt: 'TypeScript type annotations add runtime checks that protect against invalid data from external sources like APIs.',
      answer: false,
      explanation:
        'Types are erased before the code runs. They cannot protect against bad data at runtime — that requires explicit validation code (or a library like Zod). TypeScript is a compile-time tool only.',
    },
    {
      kind: 'mc',
      id: 't0-exam-7',
      prompt: 'Why is `JSON.parse(str) as MyType` potentially dangerous?',
      choices: [
        'JSON.parse returns undefined for invalid JSON',
        'The `as` cast silences TypeScript but provides no runtime validation',
        'JSON.parse only works with string values, not objects',
        'The `as` keyword is only valid for primitive types',
      ],
      answer: 1,
      explanation:
        '`as MyType` is a promise to TypeScript: "trust me, this is the right shape." TypeScript accepts it without question. If the actual parsed value differs from `MyType`, the code continues with the wrong shape and there is no error at runtime — because the type annotation was erased.',
    },
    {
      kind: 'mc',
      id: 't0-exam-8',
      prompt: 'Which TypeScript construct survives into the compiled JavaScript output (is NOT erased)?',
      choices: [
        'interface declarations',
        'type alias declarations',
        'Regular (non-const) enum declarations',
        'Function return type annotations',
      ],
      answer: 2,
      explanation:
        'A regular `enum` compiles to a JavaScript object that exists at runtime. Interfaces, type aliases, and all type annotations are fully erased. `const enum` members are inlined and the enum itself is erased.',
    },
    // ── Lesson 03: tsconfig Anatomy ────────────────────────────────────────
    {
      kind: 'mc',
      id: 't0-exam-9',
      prompt: 'What is the effect of setting `"strict": true` in tsconfig?',
      choices: [
        'It enables every TypeScript compiler option including experimental ones',
        'It enables a bundle of safety checks including strictNullChecks and noImplicitAny',
        'It prevents any JavaScript files from being included in the project',
        'It forces all variables to have explicit type annotations',
      ],
      answer: 1,
      explanation:
        '`"strict": true` is a shorthand that enables a curated set of safety flags: `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictPropertyInitialization`, and several more. It does not enable experimental flags or affect JS file inclusion.',
    },
    {
      kind: 'tf',
      id: 't0-exam-10',
      prompt: '`"skipLibCheck": true` skips type-checking of your own `.ts` source files to speed up the compiler.',
      answer: false,
      explanation:
        '`skipLibCheck` skips `.d.ts` declaration files in `node_modules`, not your own source files. Your files are always fully type-checked. The flag prevents errors from third-party type definitions from blocking your build.',
    },
    {
      kind: 'mc',
      id: 't0-exam-11',
      prompt: 'When should you use `"noEmit": true` instead of `"outDir"`?',
      choices: [
        'When you want TypeScript to produce faster output',
        'When a bundler like Vite handles compilation and TypeScript only needs to type-check',
        'When you want all type annotations removed from source files',
        'When you are building a library that exports TypeScript types',
      ],
      answer: 1,
      explanation:
        '`noEmit: true` means TypeScript acts as a pure type-checker and writes no files. This is correct when Vite or another bundler handles the actual compilation. `outDir` is for when `tsc` itself is the build tool producing the final JavaScript.',
    },
    // ── Lesson 04: Tooling ────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't0-exam-12',
      prompt: 'A developer runs `vite build` and it succeeds. Does this mean there are no TypeScript type errors?',
      choices: [
        'Yes — Vite runs tsc internally before building',
        'No — Vite uses esbuild which strips types without checking them',
        'Yes — esbuild performs incremental type-checking for performance',
        'No — Vite only checks files that were changed since the last build',
      ],
      answer: 1,
      explanation:
        "Vite uses esbuild to transpile TypeScript, and esbuild does not type-check. A `vite build` can succeed with hundreds of type errors. You need a separate `tsc --noEmit` step (typically in CI) to actually catch type errors.",
    },
    {
      kind: 'mc',
      id: 't0-exam-13',
      prompt: 'What provides autocomplete, hover types, and go-to-definition in VS Code?',
      choices: [
        'tsc running in background watch mode',
        'The TypeScript Language Server (tsserver)',
        'ESLint with the TypeScript plugin',
        'Vite\'s dev server HMR analysis',
      ],
      answer: 1,
      explanation:
        'VS Code communicates with `tsserver` (the TypeScript Language Server) over the Language Server Protocol. It is a persistent, optimised process that provides all editor intelligence. It is separate from `tsc --watch` which only prints errors to the terminal.',
    },
    {
      kind: 'tf',
      id: 't0-exam-14',
      prompt: '`tsx` type-checks your TypeScript code before executing it.',
      answer: false,
      explanation:
        '`tsx` is built on esbuild and only strips types — it does not type-check. This makes it very fast to start. For development scripts where type-correctness matters, use `ts-node` (which runs through `tsc`) or add a separate `tsc --noEmit` step.',
    },
    {
      kind: 'mc',
      id: 't0-exam-15',
      prompt: 'In a typical CI pipeline for a Vite app, what is the purpose of running `tsc --noEmit` as a separate step?',
      choices: [
        'To produce the compiled JavaScript output for deployment',
        'To generate TypeScript declaration files for library consumers',
        'To gate the merge on type correctness — Vite\'s build step does not check types',
        'To update the tsconfig.json with the latest compiler settings',
      ],
      answer: 2,
      explanation:
        '`tsc --noEmit` in CI is the type-checking gate. Because `vite build` (esbuild) never type-checks, you need an explicit step that fails the pipeline when type errors exist. This prevents type errors from reaching production.',
    },
  ],
}
