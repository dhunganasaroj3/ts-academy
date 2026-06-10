import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/02-any-unknown-never-void/ex1',
    lessonId: 'tier1/02-any-unknown-never-void',
    title: 'Narrow the unknown',
    difficulty: 'warmup',
    instructions:
      'The function `getErrorMessage` receives an `unknown` value thrown from a try/catch. Make it return `err.message` if `err` is an `Error`, or `String(err)` otherwise. The return type must be `string`.',
    starterCode: `function getErrorMessage(err: unknown): string {
  // TODO: narrow err and return the right string
  return ''
}
`,
    testCode: `
type _cases = [
  Expect<Equal<ReturnType<typeof getErrorMessage>, string>>,
]
const _a = getErrorMessage(new Error('boom'))
const _b = getErrorMessage('plain string')
const _c = getErrorMessage(42)
`,
    hints: [
      'Use `instanceof Error` to check if the value is an Error object.',
      'Inside the `if (err instanceof Error)` branch, TypeScript knows `err.message` is safe.',
      'function getErrorMessage(err: unknown): string { if (err instanceof Error) return err.message; return String(err) }',
    ],
    solution: `function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  return String(err)
}
`,
  },
  {
    id: 'tier1/02-any-unknown-never-void/ex2',
    lessonId: 'tier1/02-any-unknown-never-void',
    title: 'Exhaustiveness with never',
    difficulty: 'easy',
    instructions:
      'Add a `default` case to the `describeShape` switch that assigns the remaining value to `_exhaustive: never`. This will cause a compile error if anyone adds a new `Shape` without updating the function. Do not change the `Shape` type.',
    starterCode: `type Shape = 'circle' | 'square' | 'triangle'

function describeShape(s: Shape): string {
  switch (s) {
    case 'circle':   return 'round'
    case 'square':   return 'four equal sides'
    case 'triangle': return 'three sides'
    // Add exhaustiveness check here
  }
}
`,
    testCode: `
type _ret = ReturnType<typeof describeShape>
type _cases = [
  Expect<Equal<_ret, string>>,
]
const _r = describeShape('circle')
`,
    hints: [
      'Add a `default:` case after `triangle`.',
      'Inside the default, write `const _exhaustive: never = s` — if TypeScript can prove the switch is exhaustive, this line type-checks fine.',
      'Then `return _exhaustive` to satisfy the string return type (never is assignable to everything).',
    ],
    solution: `type Shape = 'circle' | 'square' | 'triangle'

function describeShape(s: Shape): string {
  switch (s) {
    case 'circle':   return 'round'
    case 'square':   return 'four equal sides'
    case 'triangle': return 'three sides'
    default: {
      const _exhaustive: never = s
      return _exhaustive
    }
  }
}
`,
  },
]
