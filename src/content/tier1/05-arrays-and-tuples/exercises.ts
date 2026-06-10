import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/05-arrays-and-tuples/ex1',
    lessonId: 'tier1/05-arrays-and-tuples',
    title: 'Type the useState signature',
    difficulty: 'warmup',
    instructions:
      'Implement `useCounter` so it returns a tuple `[number, () => void]` — the current count and an increment function. The return type must be an exact tuple, not `(number | (() => void))[]`.',
    starterCode: `function useCounter(initial: number) {
  let count = initial
  const increment = () => { count++ }
  return [count, increment]
}
`,
    testCode: `
type _ret = ReturnType<typeof useCounter>
type _cases = [
  Expect<Equal<_ret, [number, () => void]>>,
]
const [c, inc] = useCounter(0)
const _c: number = c
`,
    hints: [
      'TypeScript infers `(number | (() => void))[]` from the array literal. You need to force a tuple.',
      'Add an explicit return type annotation: `: [number, () => void]`.',
      'Or append `as const` to the returned array — but that gives a `readonly` tuple, which is slightly different. The annotation approach is cleaner here.',
    ],
    solution: `function useCounter(initial: number): [number, () => void] {
  let count = initial
  const increment = () => { count++ }
  return [count, increment]
}
`,
  },
  {
    id: 'tier1/05-arrays-and-tuples/ex2',
    lessonId: 'tier1/05-arrays-and-tuples',
    title: 'Readonly config list',
    difficulty: 'easy',
    instructions:
      'Declare `ALLOWED_ORIGINS` as a `readonly` array of strings so no one can accidentally push to it. The array must already contain at least one value and mutations must be rejected by the type system.',
    starterCode: `const ALLOWED_ORIGINS = [
  'https://example.com',
  'https://app.example.com',
]

// This must be a type error in the test:
ALLOWED_ORIGINS.push('https://evil.com')
`,
    testCode: `
type _arr = typeof ALLOWED_ORIGINS
// push must not exist on the type
// @ts-expect-error -- readonly array must reject push
ALLOWED_ORIGINS.push('https://evil.com')
`,
    hints: [
      'Remove the mutation line from your code — the test supplies its own `@ts-expect-error` version.',
      'Add `: readonly string[]` to the `const ALLOWED_ORIGINS` declaration.',
      'Alternatively use `as const` which gives `readonly [\'https://example.com\', \'https://app.example.com\']`.',
    ],
    solution: `const ALLOWED_ORIGINS: readonly string[] = [
  'https://example.com',
  'https://app.example.com',
]
`,
  },
]
