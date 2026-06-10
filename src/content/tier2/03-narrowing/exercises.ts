import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/03-narrowing/ex1',
    lessonId: 'tier2/03-narrowing',
    title: 'Narrow before accessing methods',
    difficulty: 'warmup',
    instructions:
      'The `formatId` function receives a `string | number`. Add the correct `typeof` guard before each return so TypeScript is satisfied. The function must return a padded string for numbers and an uppercased string for strings.',
    starterCode: `function formatId(id: string | number): string {
  // Add typeof narrowing:
  return id.toString()  // This won't type-check for the full solution
}
`,
    testCode: `
const _s = formatId('abc')
const _n = formatId(7)
type _cases = [
  Expect<Equal<typeof _s, string>>,
  Expect<Equal<typeof _n, string>>,
]
// Check correct behavior:
const _numResult = formatId(7)
const _strResult = formatId('abc')
// @ts-expect-error -- must not accept booleans
formatId(true)
`,
    hints: [
      'Use `if (typeof id === "number")` to check for the number branch.',
      'Return `String(id).padStart(6, "0")` for numbers and `id.toUpperCase()` for strings.',
    ],
    solution: `function formatId(id: string | number): string {
  if (typeof id === 'number') {
    return String(id).padStart(6, '0')
  }
  return id.toUpperCase()
}
`,
  },
  {
    id: 'tier2/03-narrowing/ex2',
    lessonId: 'tier2/03-narrowing',
    title: 'Filter out nulls with a type predicate',
    difficulty: 'easy',
    instructions:
      'The `compact` function should filter `null` and `undefined` from an array and return a typed `T[]`. Using `.filter(Boolean)` alone does not narrow the type. Add a type predicate so the return type is `T[]` not `(T | null | undefined)[]`.',
    starterCode: `function compact<T>(arr: (T | null | undefined)[]): T[] {
  // filter(Boolean) removes nulls at runtime but TypeScript doesn't narrow it.
  // Fix this so the return type is T[], not (T | null | undefined)[].
  return arr.filter(Boolean) as T[]
}
`,
    testCode: `
const nums = compact([1, null, 2, undefined, 3])
const strs = compact(['a', null, 'b'])
type _cases = [
  Expect<Equal<typeof nums, number[]>>,
  Expect<Equal<typeof strs, string[]>>,
]
`,
    hints: [
      'Replace `filter(Boolean)` with a callback that includes a type predicate.',
      'A type predicate looks like `(v): v is T => ...`.',
      "Use `.filter((v): v is T => v !== null && v !== undefined)`.",
    ],
    solution: `function compact<T>(arr: (T | null | undefined)[]): T[] {
  return arr.filter((v): v is T => v !== null && v !== undefined)
}
`,
  },
]
