import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier0/02-type-erasure/ex1',
    lessonId: 'tier0/02-type-erasure',
    title: 'Guard the boundary',
    difficulty: 'easy',
    instructions:
      'The function `getPort` reads an environment variable and should return a `number`. Right now it returns the raw `string | undefined` which makes callers unhappy. Add a runtime guard: if the value is missing or not a valid integer, return the default `3000`. The test verifies the return type is `number`.',
    starterCode: `// Fix getPort so it always returns a number.
function getPort(env: Record<string, string | undefined>): string | undefined {
  return env['PORT']
}

// Quick manual check:
console.log(getPort({ PORT: '8080' }))   // should print 8080
console.log(getPort({}))                 // should print 3000
`,
    testCode: `
type _return = ReturnType<typeof getPort>
type _cases = [
  Expect<Equal<_return, number>>,
]
const _a: number = getPort({ PORT: '4000' })
const _b: number = getPort({})
`,
    hints: [
      'Change the return type annotation to `: number`.',
      'Use `parseInt` or `Number()` to convert the string, and check `isNaN` to catch invalid values.',
      'const val = parseInt(env[\'PORT\'] ?? \'\', 10); return isNaN(val) ? 3000 : val',
    ],
    solution: `function getPort(env: Record<string, string | undefined>): number {
  const val = parseInt(env['PORT'] ?? '', 10)
  return isNaN(val) ? 3000 : val
}

console.log(getPort({ PORT: '8080' }))
console.log(getPort({}))
`,
  },
]
