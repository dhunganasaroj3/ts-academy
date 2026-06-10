import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/01-primitives-and-inference/ex1',
    lessonId: 'tier1/01-primitives-and-inference',
    title: 'Annotate the function',
    difficulty: 'warmup',
    instructions:
      'The function `formatPrice` is missing its parameter and return type annotations. Add them so the tests pass. The function takes a `number` and returns a `string`.',
    starterCode: `function formatPrice(amount) {
  return \`$\${amount.toFixed(2)}\`
}
`,
    testCode: `
type _cases = [
  Expect<Equal<Parameters<typeof formatPrice>[0], number>>,
  Expect<Equal<ReturnType<typeof formatPrice>, string>>,
]
const _result = formatPrice(9.99)
`,
    hints: [
      'Add `: number` after the parameter name and `: string` after the closing parenthesis.',
      'function formatPrice(amount: number): string { ... }',
    ],
    solution: `function formatPrice(amount: number): string {
  return \`$\${amount.toFixed(2)}\`
}
`,
  },
  {
    id: 'tier1/01-primitives-and-inference/ex2',
    lessonId: 'tier1/01-primitives-and-inference',
    title: 'Fix the variable declaration',
    difficulty: 'easy',
    instructions:
      'The variable `userId` is declared as `let` and immediately set to a bigint. Later code tries to assign a plain `number` to it — that must be rejected. Add an explicit type annotation so `userId` is always `bigint` and the reassignment attempt causes a type error.',
    starterCode: `let userId = 9007199254740993n

// This line must be a type error:
userId = 42
`,
    testCode: `
type _cases = [
  Expect<Equal<typeof userId, bigint>>,
]
// The assignment above must remain a @ts-expect-error
// @ts-expect-error -- number is not assignable to bigint
userId = 42
`,
    hints: [
      'With just `let userId = 9007199254740993n`, TypeScript infers `bigint` — so the annotation may already be correct. The issue is the assignment on the next line must stay a type error.',
      'Add `: bigint` to the declaration: `let userId: bigint = 9007199254740993n`. The reassignment with a `number` must remain commented with `// @ts-expect-error` in the test.',
      'Remove the line `userId = 42` from your starter code — the test already supplies the `@ts-expect-error` version.',
    ],
    solution: `let userId: bigint = 9007199254740993n
`,
  },
]
