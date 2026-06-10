import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier0/04-tooling/ex1',
    lessonId: 'tier0/04-tooling',
    title: 'Understand esbuild type-stripping',
    difficulty: 'warmup',
    instructions:
      "This playground uses esbuild to run code — just like Vite does. The starter code has an intentional type mismatch: `repeat` returns a `string` but is annotated as returning `number`. Your task: fix the return type annotation to match the actual implementation (`string`), so the type error goes away. The runtime output won't change because esbuild strips types anyway — but we want zero red squiggles.",
    starterCode: `// Fix the return type annotation — it doesn't match the implementation.
function repeat(s: string, times: number): number {
  return s.repeat(times)
}

console.log(repeat('ha', 3))  // logs 'hahaha'
`,
    testCode: `
type _return = ReturnType<typeof repeat>
type _cases = [
  Expect<Equal<_return, string>>,
]
`,
    hints: [
      'Look at what `s.repeat(times)` actually returns — it is a string, not a number.',
      'Change `: number` after the closing parenthesis to `: string`.',
    ],
    solution: `function repeat(s: string, times: number): string {
  return s.repeat(times)
}

console.log(repeat('ha', 3))
`,
  },
]
