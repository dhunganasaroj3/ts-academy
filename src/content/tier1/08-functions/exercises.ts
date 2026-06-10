import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/08-functions/ex1',
    lessonId: 'tier1/08-functions',
    title: 'Type a callback parameter',
    difficulty: 'warmup',
    instructions:
      'The function `mapStrings` takes an array of strings and a callback that transforms each one. Add parameter and return type annotations so the callback is typed as `(s: string) => string` and the function returns `string[]`.',
    starterCode: `function mapStrings(arr, callback) {
  return arr.map(callback)
}
`,
    testCode: `
type _cases = [
  Expect<Equal<Parameters<typeof mapStrings>[0], string[]>>,
  Expect<Equal<Parameters<typeof mapStrings>[1], (s: string) => string>>,
  Expect<Equal<ReturnType<typeof mapStrings>, string[]>>,
]
const _result = mapStrings(['hello', 'world'], (s) => s.toUpperCase())
`,
    hints: [
      'The first parameter is `arr: string[]`.',
      'The second parameter is `callback: (s: string) => string`.',
      'function mapStrings(arr: string[], callback: (s: string) => string): string[]',
    ],
    solution: `function mapStrings(arr: string[], callback: (s: string) => string): string[] {
  return arr.map(callback)
}
`,
  },
  {
    id: 'tier1/08-functions/ex2',
    lessonId: 'tier1/08-functions',
    title: 'Write an overloaded format function',
    difficulty: 'easy',
    instructions:
      'Write overload signatures for `format` so that when called with a `Date` it returns a `string`, and when called with a `number` it returns a `string` too — but the overloads must be specific enough that each call site knows it gets `string` back without needing a union.\n\nAlso add an optional `locale?: string` parameter (same in both overloads). The implementation is provided.',
    starterCode: `// Add two overload signatures here, then keep the implementation.

function format(value: Date | number, locale?: string): string {
  if (value instanceof Date) {
    return value.toLocaleDateString(locale)
  }
  return value.toLocaleString(locale)
}
`,
    testCode: `
type _d = ReturnType<typeof format>
type _cases = [
  Expect<Equal<_d, string>>,
]
const _s1: string = format(new Date())
const _s2: string = format(42)
const _s3: string = format(new Date(), 'en-US')
`,
    hints: [
      'Write the overloads before the implementation: one for `(value: Date, locale?: string): string` and one for `(value: number, locale?: string): string`.',
      'The implementation signature `(value: Date | number, locale?: string): string` stays as-is.',
    ],
    solution: `function format(value: Date, locale?: string): string
function format(value: number, locale?: string): string
function format(value: Date | number, locale?: string): string {
  if (value instanceof Date) {
    return value.toLocaleDateString(locale)
  }
  return value.toLocaleString(locale)
}
`,
  },
]
