import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/12-declaration-files/ex1',
    lessonId: 'tier2/12-declaration-files',
    title: 'Write ambient declarations for a build-time constant',
    difficulty: 'easy',
    instructions:
      'A bundler injects the constants `__APP_VERSION__` (a string) and `__FEATURE_FLAGS__` (an object with `darkMode: boolean` and `betaSearch: boolean`) into the global scope at build time. Write the ambient `declare const` declarations so TypeScript knows their types.',
    starterCode: `// Declare the two bundler-injected constants here:
// __APP_VERSION__: string
// __FEATURE_FLAGS__: { darkMode: boolean; betaSearch: boolean }

// After your declarations, the code below should type-check:
function getVersionBanner(): string {
  return \`App v\${__APP_VERSION__}\`
}

function isDarkModeEnabled(): boolean {
  return __FEATURE_FLAGS__.darkMode
}

console.log(getVersionBanner())
console.log(isDarkModeEnabled())
`,
    testCode: `
type _cases = [
  Expect<Equal<typeof __APP_VERSION__, string>>,
  Expect<Equal<typeof __FEATURE_FLAGS__, { darkMode: boolean; betaSearch: boolean }>>,
]
`,
    hints: [
      'Use `declare const name: Type` for each global constant.',
      '`declare const __FEATURE_FLAGS__: { darkMode: boolean; betaSearch: boolean }`',
      'Both declarations go at the top of the file before any usage.',
    ],
    solution: `declare const __APP_VERSION__: string
declare const __FEATURE_FLAGS__: { darkMode: boolean; betaSearch: boolean }

function getVersionBanner(): string {
  return \`App v\${__APP_VERSION__}\`
}

function isDarkModeEnabled(): boolean {
  return __FEATURE_FLAGS__.darkMode
}

console.log(getVersionBanner())
console.log(isDarkModeEnabled())
`,
  },
  {
    id: 'tier2/12-declaration-files/ex2',
    lessonId: 'tier2/12-declaration-files',
    title: 'Add types for an untyped function library',
    difficulty: 'medium',
    instructions:
      "Below is a `declare module` block for a fictional `'string-utils'` package. The package exports: `truncate(str: string, maxLen: number): string`, `slugify(str: string): string`, and a `VERSION` constant of type `string`. Fill in the declarations so the usage below type-checks.",
    starterCode: `declare module 'string-utils' {
  // Add declarations for truncate, slugify, and VERSION here
}

// Usage (should type-check after you fill in the module):
// import { truncate, slugify, VERSION } from 'string-utils'
// In the playground, we simulate inline:
declare const truncate: (str: string, maxLen: number) => string
declare const slugify: (str: string) => string
declare const strVersion: string

const title = truncate('A very long article title that exceeds the limit', 20)
const slug = slugify('Hello World!')

console.log(title, slug, strVersion)
`,
    testCode: `
type _cases = [
  Expect<Equal<typeof truncate, (str: string, maxLen: number) => string>>,
  Expect<Equal<typeof slugify, (str: string) => string>>,
  Expect<Equal<typeof strVersion, string>>,
]
`,
    hints: [
      'Each exported item uses `export function`, `export const`, etc. inside the `declare module` block.',
      '`export function truncate(str: string, maxLen: number): string`',
      `declare module 'string-utils' {
  export function truncate(str: string, maxLen: number): string
  export function slugify(str: string): string
  export const VERSION: string
}`,
    ],
    solution: `declare module 'string-utils' {
  export function truncate(str: string, maxLen: number): string
  export function slugify(str: string): string
  export const VERSION: string
}

// Usage (should type-check after you fill in the module):
// import { truncate, slugify, VERSION } from 'string-utils'
// In the playground, we simulate inline:
declare const truncate: (str: string, maxLen: number) => string
declare const slugify: (str: string) => string
declare const strVersion: string

const title = truncate('A very long article title that exceeds the limit', 20)
const slug = slugify('Hello World!')

console.log(title, slug, strVersion)
`,
  },
]
