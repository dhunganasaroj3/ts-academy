import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/02-module-augmentation',
  questions: [
    {
      kind: 'mc',
      id: 't4-ma-1',
      prompt: 'You want to add a `currentUser` field to Passport\'s `Request` type. Which file structure is correct?',
      choices: [
        'Create `src/types/passport.ts` with `type Request = { currentUser: User }`',
        'Create `src/types/passport.d.ts` with `export {}` and `declare module "passport" { interface Request { currentUser: User } }`',
        'Modify `node_modules/@types/passport/index.d.ts` directly',
        'Use `extends` to create a `MyRequest extends Request` type and use that everywhere',
      ],
      answer: 1,
      explanation:
        'Module augmentation lives in a `.d.ts` file in your project — never edit `node_modules`. The `export {}` makes it a module (required for `declare module` to work), and `declare module "passport"` re-opens the library\'s types.',
    },
    {
      kind: 'tf',
      id: 't4-ma-2',
      prompt: 'A `.d.ts` file with no `import` or `export` statement can still successfully augment a module with `declare module "some-lib" { ... }`.',
      answer: false,
      explanation:
        'A file without any `import` or `export` is treated as a script, not a module. In a script, `declare module` is a *ambient module declaration* (it declares the whole module, not merges with it). You must have at least `export {}` to make the file a module and enable proper augmentation.',
    },
    {
      kind: 'mc',
      id: 't4-ma-3',
      prompt: 'Which declaration augments the *global* `window` object (not a specific module)?',
      choices: [
        `declare module 'window' { interface Window { myProp: string } }`,
        `declare global { interface Window { myProp: string } }`,
        `interface Window { myProp: string }  // top level`,
        `export interface Window { myProp: string }`,
      ],
      answer: 1,
      explanation:
        '`declare global { }` is the correct syntax to augment the global scope from inside a module file. Top-level `interface Window` only works in script files and may collide with other declarations.',
    },
    {
      kind: 'type-eval',
      id: 't4-ma-4',
      prompt: 'After this augmentation, what is the type of `session.user?.id`?',
      code: `declare module 'fake-auth' {
  interface Session { user?: { name: string } }
}
declare module 'fake-auth' {
  interface Session { user?: { name: string; id: string } }
}
import type { Session } from 'fake-auth'
declare const session: Session`,
      choices: ['`string | undefined`', '`string`', '`never`', '`unknown`'],
      answer: 0,
      explanation:
        '`user` is optional (the `?`), so `session.user` may be undefined. When present, `id` is `string`. The optional chain `?.id` therefore produces `string | undefined`.',
    },
    {
      kind: 'mc',
      id: 't4-ma-5',
      prompt: 'Vite\'s `env.d.ts` augments `ImportMetaEnv`. What is the practical benefit?',
      choices: [
        '`import.meta.env` gets autocomplete for your custom env variable names',
        'Vite will validate the env variables at build time and throw if missing',
        'The env variables are automatically base64-encoded',
        'Tree-shaking removes unused env references',
      ],
      answer: 0,
      explanation:
        'The augmentation is purely at the type level — it gives your IDE autocomplete and TypeScript catches typos in variable names. Runtime validation (throwing on missing vars) requires a library like `zod` or `t3-env`.',
    },
  ],
}
