import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/11-modules-and-import-type',
  questions: [
    {
      kind: 'mc',
      id: 't2-mod-1',
      prompt: 'What is the primary reason to use `import type` instead of a regular `import` for a type?',
      choices: [
        'It makes the type available at runtime via `typeof`',
        'It guarantees the import is fully erased from the compiled JavaScript output',
        'It prevents the type from being re-exported',
        'It makes the import work across module boundaries',
      ],
      answer: 1,
      explanation:
        '`import type` is a type-only import that is guaranteed to be erased at compile time. Bundlers and transpilers (esbuild, SWC) know it is safe to drop. Regular imports require analysis to determine if they produce runtime artifacts.',
    },
    {
      kind: 'tf',
      id: 't2-mod-2',
      prompt: 'With `isolatedModules: true` (or `verbatimModuleSyntax`), you can import a type with a regular `import` statement as long as you only use it as a type annotation.',
      answer: false,
      explanation:
        'With `isolatedModules` / `verbatimModuleSyntax`, the compiler processes each file in isolation. It cannot determine whether an imported name is a type or value without full program analysis — so it requires you to use `import type` explicitly. A regular import of a type will produce a build error.',
    },
    {
      kind: 'mc',
      id: 't2-mod-3',
      prompt: 'Which `moduleResolution` setting should you use in a Vite-based frontend project?',
      choices: [
        '`node` — the classic Node.js CommonJS resolver',
        '`nodenext` — required for all modern TypeScript projects',
        '`bundler` — mirrors how Vite/esbuild resolve modules',
        '`classic` — the original TypeScript resolver',
      ],
      answer: 2,
      explanation:
        '`moduleResolution: "bundler"` is designed for bundler toolchains (Vite, esbuild, Webpack). It allows extension-less imports and respects package.json `exports`. `nodenext` is for Node.js ESM and requires explicit `.js` extensions.',
    },
    {
      kind: 'mc',
      id: 't2-mod-4',
      prompt: 'Why do TypeScript files targeting Node.js ESM (`moduleResolution: "nodenext"`) often have `.js` extensions in import paths even though the files are `.ts`?',
      choices: [
        'It is a bug in TypeScript that has not been fixed',
        'Node.js resolves the compiled `.js` output, so the extension in source must match the output extension',
        'It prevents TypeScript from stripping the type annotations',
        '`.js` imports are faster than extension-less imports',
      ],
      answer: 1,
      explanation:
        'Node.js ESM resolution looks for the literal path you write. When you write `./utils.js`, Node.js finds `utils.js` at runtime (the compiled output). TypeScript understands this convention and redirects to `utils.ts` at compile time. So you write `.js` extensions in your TypeScript source.',
    },
    {
      kind: 'tf',
      id: 't2-mod-5',
      prompt: 'Preferring named exports over default exports improves refactoring safety and tree-shaking.',
      answer: true,
      explanation:
        'Named exports have stable identifiers that IDEs can track across renames. Bundlers can also tree-shake named exports individually. Default exports are anonymous from the importer\'s perspective — they can be renamed to anything, which confuses tooling.',
    },
  ],
}
