import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier0/03-tsconfig-anatomy',
  questions: [
    {
      kind: 'mc',
      id: 't0-tsc-1',
      prompt: 'What does `"noEmit": true` do in a tsconfig?',
      choices: [
        'Prevents TypeScript from reporting any errors',
        'Tells TypeScript to type-check but not write any output JavaScript files',
        'Disables all compiler optimisations',
        'Removes type annotations from the source files in place',
      ],
      answer: 1,
      explanation:
        '`noEmit: true` means the compiler runs its full analysis and reports all errors, but writes no output files. This is the correct setting when a bundler like Vite or esbuild handles the actual compilation — TypeScript\'s only job is to act as a type-checker.',
    },
    {
      kind: 'mc',
      id: 't0-tsc-2',
      prompt: 'Which sub-flag, enabled by `"strict": true`, prevents `null` from being assigned to a `string` variable?',
      choices: [
        'noImplicitAny',
        'strictFunctionTypes',
        'strictNullChecks',
        'strictPropertyInitialization',
      ],
      answer: 2,
      explanation:
        '`strictNullChecks` is the flag that separates `null` and `undefined` from every other type. With it on, `const s: string = null` is a type error. Without it, `null` is assignable to any type, hiding entire classes of runtime bugs.',
    },
    {
      kind: 'tf',
      id: 't0-tsc-3',
      prompt: '`"skipLibCheck": true` skips type-checking of your own source files to speed up compilation.',
      answer: false,
      explanation:
        '`skipLibCheck` skips `.d.ts` declaration files in `node_modules`, not your own source files. Your source files are always fully checked. The flag exists to avoid errors caused by conflicting or incorrect type definitions from third-party packages.',
    },
    {
      kind: 'mc',
      id: 't0-tsc-4',
      prompt: 'A Vite project uses esbuild to compile TypeScript. Which `moduleResolution` value is correct?',
      choices: [
        '"Classic"',
        '"Node"',
        '"Bundler"',
        '"Node16"',
      ],
      answer: 2,
      explanation:
        '`"moduleResolution": "Bundler"` (TypeScript 5.0+) tells the compiler that a bundler handles the final module resolution. It allows the modern ESM import conventions (extensionless imports, directory index files) that Vite supports. `"Node16"` / `"NodeNext"` are for native Node.js ESM, not bundled apps.',
    },
    {
      kind: 'mc',
      id: 't0-tsc-5',
      prompt: 'You add `"include": ["src"]` to tsconfig. What happens to files outside `src/`?',
      choices: [
        'They are type-checked but not compiled',
        'They are still included because `include` only adds, never removes',
        'TypeScript ignores them unless they are explicitly imported by a file inside `src/`',
        'TypeScript errors on them because they are outside the project root',
      ],
      answer: 2,
      explanation:
        '`include` defines the set of root files. Files outside it are invisible to the compiler *unless* they are transitively imported by a file that is inside `include`. So a utility file in `scripts/` would be excluded unless something in `src/` imports it.',
    },
    {
      kind: 'tf',
      id: 't0-tsc-6',
      prompt: '`"isolatedModules": true` is relevant for esbuild and SWC because those tools compile each file independently without cross-file analysis.',
      answer: true,
      explanation:
        'esbuild and SWC are single-file transpilers — they never look across files when transforming TypeScript. `isolatedModules: true` makes TypeScript flag patterns (like re-exporting a type without `export type`) that would break single-file compilation. Vite enables this flag for exactly this reason.',
    },
    {
      kind: 'mc',
      id: 't0-tsc-7',
      prompt: 'What is the purpose of the `"target"` option in tsconfig?',
      choices: [
        'It specifies the TypeScript version to use',
        'It controls which JavaScript syntax features the compiled output uses',
        'It sets the minimum Node.js version the project supports',
        'It determines which TypeScript strict checks are enabled',
      ],
      answer: 1,
      explanation:
        '`target` tells the compiler which JavaScript syntax it can emit. `"ES2022"` keeps modern syntax like class fields and `at()` as-is. `"ES5"` would downcompile arrow functions, `async/await`, and `class` to ES5-compatible equivalents. It does not control TypeScript version or Node.js compatibility.',
    },
  ],
}
