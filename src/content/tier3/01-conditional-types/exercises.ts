import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/01-conditional-types/ex1',
    lessonId: 'tier3/01-conditional-types',
    title: 'Implement NonNullable from scratch',
    difficulty: 'medium',
    instructions:
      'Implement `MyNonNullable<T>` without using the built-in `NonNullable`. It should strip `null` and `undefined` from T, preserving everything else. Use a conditional type.',
    starterCode: `// Implement without using the built-in NonNullable<T>
type MyNonNullable<T> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<MyNonNullable<string>, string>>,
  Expect<Equal<MyNonNullable<string | null>, string>>,
  Expect<Equal<MyNonNullable<string | undefined>, string>>,
  Expect<Equal<MyNonNullable<string | null | undefined>, string>>,
  Expect<Equal<MyNonNullable<null>, never>>,
  Expect<Equal<MyNonNullable<number | null | boolean>, number | boolean>>,
]
`,
    hints: [
      'Use the pattern `T extends SomeType ? ThenBranch : ElseBranch`.',
      '`null | undefined` is the "bad" set — if T extends it, return `never`.',
      'type MyNonNullable<T> = T extends null | undefined ? never : T',
    ],
    solution: `type MyNonNullable<T> = T extends null | undefined ? never : T
`,
  },
  {
    id: 'tier3/01-conditional-types/ex2',
    lessonId: 'tier3/01-conditional-types',
    title: 'Conditional API response shape',
    difficulty: 'medium',
    instructions:
      'Implement `ApiResponse<T, E>` where E defaults to `string`. If E is `never`, the type should be `{ ok: true; data: T }`. Otherwise it should be `{ ok: true; data: T } | { ok: false; error: E }`. This models the two shapes a typed fetch wrapper might return.',
    starterCode: `// E defaults to string. When E is never, only the success shape exists.
type ApiResponse<T, E = string> = unknown
`,
    testCode: `
type SuccessOnly = ApiResponse<number, never>
type WithError   = ApiResponse<number, string>
type DefaultErr  = ApiResponse<boolean>

type _cases = [
  Expect<Equal<SuccessOnly, { ok: true; data: number }>>,
  Expect<Equal<WithError, { ok: true; data: number } | { ok: false; error: string }>>,
  Expect<Equal<DefaultErr, { ok: true; data: boolean } | { ok: false; error: string }>>,
]
`,
    hints: [
      'Check whether `E` is `never` using a conditional type.',
      '`[E] extends [never]` (wrapped in a tuple) is the standard way to check for `never` — bare `E extends never` distributes and always gives `never`.',
      'type ApiResponse<T, E = string> = [E] extends [never] ? { ok: true; data: T } : { ok: true; data: T } | { ok: false; error: E }',
    ],
    solution: `type ApiResponse<T, E = string> =
  [E] extends [never]
    ? { ok: true; data: T }
    : { ok: true; data: T } | { ok: false; error: E }
`,
  },
]
