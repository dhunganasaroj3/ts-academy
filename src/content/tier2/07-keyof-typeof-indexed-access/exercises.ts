import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/07-keyof-typeof-indexed-access/ex1',
    lessonId: 'tier2/07-keyof-typeof-indexed-access',
    title: 'Derive types from a const config',
    difficulty: 'easy',
    instructions:
      'Given the `THEME` const object, derive `ThemeColor` (the union of valid color names) and `ThemeColorValue` (the union of color hex values) using `keyof typeof` and indexed access. Do not manually write the unions.',
    starterCode: `const THEME = {
  primary:   '#0070f3',
  secondary: '#7928ca',
  success:   '#17c964',
  danger:    '#f31260',
} as const

// Derive these from THEME (do not write them manually):
type ThemeColor = unknown
type ThemeColorValue = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<ThemeColor, 'primary' | 'secondary' | 'success' | 'danger'>>,
  Expect<Equal<ThemeColorValue, '#0070f3' | '#7928ca' | '#17c964' | '#f31260'>>,
]

// ThemeColor must be usable as a key:
const _c: ThemeColor = 'primary'
// @ts-expect-error -- 'info' is not in THEME
const _bad: ThemeColor = 'info'
`,
    hints: [
      '`keyof typeof THEME` gives you the union of property names.',
      '`typeof THEME[keyof typeof THEME]` gives you the union of property values.',
    ],
    solution: `const THEME = {
  primary:   '#0070f3',
  secondary: '#7928ca',
  success:   '#17c964',
  danger:    '#f31260',
} as const

type ThemeColor = keyof typeof THEME
type ThemeColorValue = typeof THEME[ThemeColor]
`,
  },
  {
    id: 'tier2/07-keyof-typeof-indexed-access/ex2',
    lessonId: 'tier2/07-keyof-typeof-indexed-access',
    title: 'Typed object pluck',
    difficulty: 'medium',
    instructions:
      'Implement `pluck` so it extracts a single named property from every element of an array, returning a typed array of that property\'s type. Use `K extends keyof T` and `T[K]`.',
    starterCode: `function pluck<T extends object, K extends keyof T>(arr: T[], key: K): unknown[] {
  return arr.map(item => item[key])
}
`,
    testCode: `
const users = [
  { id: 1, name: 'Alice', active: true },
  { id: 2, name: 'Bob',   active: false },
]

const ids   = pluck(users, 'id')
const names = pluck(users, 'name')

type _cases = [
  Expect<Equal<typeof ids,   number[]>>,
  Expect<Equal<typeof names, string[]>>,
]

// @ts-expect-error -- 'email' does not exist on the user shape
pluck(users, 'email')
`,
    hints: [
      'Change the return type from `unknown[]` to `T[K][]`.',
      'The function signature needs `<T extends object, K extends keyof T>` — check if the parameters already have it.',
    ],
    solution: `function pluck<T extends object, K extends keyof T>(arr: T[], key: K): T[K][] {
  return arr.map(item => item[key])
}
`,
  },
]
