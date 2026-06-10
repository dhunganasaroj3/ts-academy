import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/07-enums-vs-literal-unions',
  questions: [
    {
      kind: 'mc',
      id: 't1-elu-1',
      prompt: 'What value does `Direction.Up` have at runtime for a numeric enum where `Up` is first?',
      code: `enum Direction { Up, Down, Left, Right }`,
      choices: ['`"Up"`', '`1`', '`0`', '`undefined`'],
      answer: 2,
      explanation:
        'Numeric enum members start at 0 by default. `Direction.Up` is `0`, `Direction.Down` is `1`, and so on. The compiled JS object also has reverse mappings (`0 → "Up"`).',
    },
    {
      kind: 'mc',
      id: 't1-elu-2',
      prompt: 'Which is the main reason modern TypeScript code prefers literal unions over enums?',
      choices: [
        'Literal unions support reverse mapping',
        'Literal unions are completely erased at compile time — zero runtime cost and no object in the bundle',
        'Enums do not support string values',
        'Literal unions allow dot-access syntax like `Status.Active`',
      ],
      answer: 1,
      explanation:
        'Literal union types disappear when TypeScript compiles to JavaScript. Enums generate an object at runtime, adding to bundle size. For most use cases the erasure benefit and structural compatibility of literal unions outweigh enum features.',
    },
    {
      kind: 'type-eval',
      id: 't1-elu-3',
      prompt: 'What is the type of `Role` after this pattern?',
      code: `const RoleObj = { Admin: 'admin', Viewer: 'viewer' } as const
type Role = typeof RoleObj[keyof typeof RoleObj]`,
      choices: [
        `string`,
        `'admin' | 'viewer'`,
        `{ Admin: 'admin'; Viewer: 'viewer' }`,
        `'Admin' | 'Viewer'`,
      ],
      answer: 1,
      explanation:
        '`keyof typeof RoleObj` is `\'Admin\' | \'Viewer\'`. Indexing the `as const` object by those keys gives the value types: `\'admin\' | \'viewer\'`. This is the standard pattern for deriving a union from a const object.',
    },
    {
      kind: 'tf',
      id: 't1-elu-4',
      prompt: '`const enum` is safe to use in projects built with Vite or esbuild.',
      answer: false,
      explanation:
        '`const enum` requires the TypeScript compiler to inline values across files, which requires whole-project analysis. Vite and esbuild use `isolatedModules` mode (each file compiled independently), making `const enum` break at runtime. Prefer a regular enum or a literal union instead.',
    },
    {
      kind: 'mc',
      id: 't1-elu-5',
      prompt: 'You receive `status: string` from an API and need to use it where `Status = \'active\' | \'inactive\'` is expected. What is the cleanest approach?',
      choices: [
        'Cast with `status as Status` at the point of use',
        'Change `Status` to just `string`',
        'Write a type guard that checks the value and narrows it',
        'Use a numeric enum instead',
      ],
      answer: 2,
      explanation:
        'A type guard (`function isStatus(s: string): s is Status { return s === \'active\' || s === \'inactive\' }`) validates at runtime and narrows the type in one go. Using `as Status` skips the validation and can hide bugs when the API sends an unexpected value.',
    },
  ],
}
