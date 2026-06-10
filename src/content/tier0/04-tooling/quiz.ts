import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier0/04-tooling',
  questions: [
    {
      kind: 'mc',
      id: 't0-tool-1',
      prompt: 'What does `tsc --noEmit` do?',
      choices: [
        'Compiles TypeScript to JavaScript without source maps',
        'Type-checks the project and reports errors, but writes no output files',
        'Removes all type annotations from source files',
        'Runs the TypeScript language server in the background',
      ],
      answer: 1,
      explanation:
        '`--noEmit` runs the full type analysis and reports all type errors, but writes zero output files. This is the canonical CI gate command — it ensures type correctness without duplicating the work that the bundler will do for the actual build.',
    },
    {
      kind: 'tf',
      id: 't0-tool-2',
      prompt: 'Vite fails a production build if your TypeScript source files contain type errors.',
      answer: false,
      explanation:
        "Vite uses esbuild to transpile TypeScript, and esbuild does not type-check. It only strips types. A Vite build can succeed even with many type errors. Type-checking must be done separately via `tsc --noEmit`, typically as a CI step before the build.",
    },
    {
      kind: 'mc',
      id: 't0-tool-3',
      prompt: 'Which tool powers the red squiggles, autocomplete, and hover-to-see-type in VS Code?',
      choices: [
        'tsc running in watch mode',
        'The TypeScript Language Server (tsserver)',
        'ESLint with typescript-eslint',
        'esbuild in development mode',
      ],
      answer: 1,
      explanation:
        'VS Code communicates with `tsserver` — a persistent process that uses the TypeScript compiler\'s analysis engine, optimised for interactivity. It re-checks only changed files and their dependants. `tsc` in watch mode is a separate CLI tool that prints errors to the terminal but does not power editor features.',
    },
    {
      kind: 'mc',
      id: 't0-tool-4',
      prompt: 'You need to run a one-off TypeScript script quickly in development. Which tool is the fastest choice (no type-checking needed)?',
      choices: ['tsc --noEmit', 'tsx', 'ts-node', 'esbuild --bundle'],
      answer: 1,
      explanation:
        '`tsx` is the fastest: it strips types with esbuild and executes the result immediately, with almost no startup overhead. `ts-node` also runs TypeScript directly but does full type-checking, making it slower for large projects. `tsc --noEmit` only checks; it doesn\'t run. `esbuild --bundle` produces a file but doesn\'t execute it.',
    },
    {
      kind: 'tf',
      id: 't0-tool-5',
      prompt: 'esbuild and SWC perform full TypeScript type-checking as part of their compilation.',
      answer: false,
      explanation:
        "esbuild and SWC are *transpilers*, not type-checkers. They parse TypeScript syntax and strip the type annotations as fast as possible, but they never validate whether the types are correct. Type-checking is always a separate step, done by `tsc` (or the language server in your editor).",
    },
    {
      kind: 'mc',
      id: 't0-tool-6',
      prompt: 'In this app\'s playground, you click Run and the code executes even though there is a type error. Why?',
      choices: [
        'The playground ignores your code and runs a pre-written example',
        'The playground uses esbuild, which strips types without type-checking',
        'The playground patches the TypeScript runtime to skip errors',
        'TypeScript only reports errors after the code has run once',
      ],
      answer: 1,
      explanation:
        "The playground uses esbuild under the hood — the same approach Vite uses. esbuild strips the TypeScript syntax and runs the resulting JavaScript. Type errors are shown by the Monaco editor's language server, but they don't block execution. This mirrors how Vite works in development.",
    },
  ],
}
