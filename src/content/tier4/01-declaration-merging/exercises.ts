import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/01-declaration-merging/ex1',
    lessonId: 'tier4/01-declaration-merging',
    title: 'Extend a library interface via merging',
    difficulty: 'medium',
    instructions: `A library ships \`interface Request { method: string; path: string }\`. Your auth middleware adds \`user?: { id: string; role: string }\` to every request.

Use declaration merging (a second \`interface Request\` block) to add the \`user\` property. Do NOT modify the original interface block.`,
    starterCode: `// Pretend this comes from a library — don't touch it.
interface Request {
  method: string
  path: string
}

// ↓ Add your augmentation here using a second interface block.

`,
    testCode: `
// After merging, Request must have all three properties.
declare const req: Request
const _m: string = req.method
const _p: string = req.path
const _u: { id: string; role: string } | undefined = req.user

type _cases = [
  Expect<Equal<Request['method'], string>>,
  Expect<Equal<Request['user'], { id: string; role: string } | undefined>>,
]
`,
    hints: [
      'Write a second `interface Request { }` block with only the new property.',
      'TypeScript merges both declarations automatically — no `extends` needed.',
      '`interface Request { user?: { id: string; role: string } }` is the entire augmentation.',
    ],
    solution: `// Pretend this comes from a library — don't touch it.
interface Request {
  method: string
  path: string
}

// Augment via declaration merging:
interface Request {
  user?: { id: string; role: string }
}
`,
  },
  {
    id: 'tier4/01-declaration-merging/ex2',
    lessonId: 'tier4/01-declaration-merging',
    title: 'Model a function-with-properties using namespace merging',
    difficulty: 'hard',
    instructions: `Model the \`createApp\` export that works like this in JavaScript:

\`\`\`js
createApp()              // call it as a function → returns { routes: [] }
createApp.version        // string property on the function itself
createApp.defaults       // { timeout: number } property
\`\`\`

Use a function declaration merged with a namespace. The tests check that the types are correct without implementing any runtime logic (use \`declare\`).`,
    starterCode: `// Declare the function signature and the namespace so they merge.

`,
    testCode: `
// Type checks — no runtime needed.
declare const app: ReturnType<typeof createApp>
const _routes: string[] = app.routes

const _v: string = createApp.version
const _d: { timeout: number } = createApp.defaults

type _cases = [
  Expect<Equal<typeof createApp.version, string>>,
  Expect<Equal<typeof createApp.defaults, { timeout: number }>>,
]
`,
    hints: [
      'Declare the function: `declare function createApp(): { routes: string[] }`',
      'Then declare a namespace with the same name and `export` the properties.',
      `\`\`\`ts
declare namespace createApp {
  export const version: string
  export const defaults: { timeout: number }
}
\`\`\``,
    ],
    solution: `declare function createApp(): { routes: string[] }

declare namespace createApp {
  export const version: string
  export const defaults: { timeout: number }
}
`,
  },
]
