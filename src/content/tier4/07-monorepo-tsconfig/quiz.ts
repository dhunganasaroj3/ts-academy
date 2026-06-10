import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/07-monorepo-tsconfig',
  questions: [
    {
      kind: 'mc',
      id: 't4-mono-1',
      prompt: 'You add a path alias `"@ui"` to `tsconfig.json`. The alias works in VS Code (TypeScript is happy) but the browser crashes with "cannot resolve @ui". What did you forget?',
      choices: [
        'You need to run `tsc --build` to make the alias take effect',
        'The bundler (Vite/webpack) also needs a matching alias configured',
        'Path aliases require `composite: true` to work',
        'You need to restart the TypeScript server in VS Code',
      ],
      answer: 1,
      explanation:
        'TypeScript\'s `paths` tells the type-checker where to find types. It does NOT configure the runtime module resolver. The bundler (Vite `resolve.alias`, webpack `resolve.alias`) must have a matching entry — otherwise the bundler can\'t find the package and the import fails at runtime.',
    },
    {
      kind: 'mc',
      id: 't4-mono-2',
      prompt: 'What does `composite: true` in a tsconfig enable?',
      choices: [
        'The package can export composite types (intersections)',
        'TypeScript will build all packages in the repo simultaneously',
        'The project\'s type information is cached for incremental builds and the project can be referenced by others',
        'All files in the project are automatically included without specifying `include`',
      ],
      answer: 2,
      explanation:
        '`composite: true` has three effects: it forces `declaration: true` (emitting `.d.ts`), enables caching via `.tsbuildinfo`, and allows other projects to list this one in their `references` array. This is the foundation of fast incremental `tsc --build` in monorepos.',
    },
    {
      kind: 'tf',
      id: 't4-mono-3',
      prompt: 'The "internal package" pattern (pointing `paths` to `.ts` source files instead of `dist`) requires `composite: true` and a build step.',
      answer: false,
      explanation:
        'The "internal package" pattern deliberately skips the build step. The consumer\'s bundler transpiles the shared source together with the app. No `tsc --build`, no `dist`, no `composite`. It\'s the simplest approach for packages that won\'t be published to npm.',
    },
    {
      kind: 'mc',
      id: 't4-mono-4',
      prompt: 'You have `packages/web` that depends on `packages/api`. How do you declare this dependency in tsconfig so `tsc --build packages/web` knows to check api first?',
      choices: [
        'Add `"include": ["../api/src"]` to web\'s tsconfig',
        'Add `"references": [{ "path": "../api" }]` to web\'s tsconfig',
        'Add `"extends": "../api/tsconfig.json"` to web\'s tsconfig',
        'Add `"composite": true` to both tsconfigss',
      ],
      answer: 1,
      explanation:
        '`references` is the array in tsconfig that declares project dependencies. With `{ "path": "../api" }`, `tsc --build packages/web` will check api\'s `.tsbuildinfo` and rebuild it if needed before building web.',
    },
    {
      kind: 'mc',
      id: 't4-mono-5',
      prompt: 'What is the role of `tsconfig.base.json` in a monorepo?',
      choices: [
        'It replaces all per-package tsconfig files — only the root config is needed',
        'It holds shared compiler options that each package\'s tsconfig extends, so settings like `strict` are set once',
        'It is a TypeScript file that exports the configuration as a JavaScript object',
        'It controls which packages are included in `tsc --build`',
      ],
      answer: 1,
      explanation:
        '`tsconfig.base.json` centralises shared options (strict, target, moduleResolution, etc.) that all packages agree on. Each package\'s tsconfig uses `"extends": "../../tsconfig.base.json"` and only adds package-specific settings like `jsx`, `outDir`, or `lib`.',
    },
  ],
}
