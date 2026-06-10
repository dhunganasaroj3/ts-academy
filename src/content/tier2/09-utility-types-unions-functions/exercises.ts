import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/09-utility-types-unions-functions/ex1',
    lessonId: 'tier2/09-utility-types-unions-functions',
    title: 'Derive wrapper types from a library function',
    difficulty: 'easy',
    instructions:
      'A third-party `search` function is declared below. Without writing out the types manually, derive `SearchArgs` (the parameter tuple) and `SearchResult` (the async resolved value). Use `Parameters`, `ReturnType`, and `Awaited`.',
    starterCode: `declare function search(
  query: string,
  limit: number,
  filters: { category: string; minRating: number },
): Promise<{ id: string; title: string; rating: number }[]>

// Derive from the function — do not write the types out manually
type SearchArgs = unknown
type SearchResult = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<SearchArgs, [string, number, { category: string; minRating: number }]>>,
  Expect<Equal<SearchResult, { id: string; title: string; rating: number }[]>>,
]
console.log('types derived')
`,
    hints: [
      '`Parameters<typeof search>` gives a tuple of the argument types.',
      '`ReturnType<typeof search>` gives `Promise<...>`. Wrap with `Awaited` to unwrap the promise.',
      'type SearchArgs = Parameters<typeof search>\ntype SearchResult = Awaited<ReturnType<typeof search>>',
    ],
    solution: `declare function search(
  query: string,
  limit: number,
  filters: { category: string; minRating: number },
): Promise<{ id: string; title: string; rating: number }[]>

type SearchArgs = Parameters<typeof search>
type SearchResult = Awaited<ReturnType<typeof search>>
`,
  },
  {
    id: 'tier2/09-utility-types-unions-functions/ex2',
    lessonId: 'tier2/09-utility-types-unions-functions',
    title: 'Filter an action union',
    difficulty: 'medium',
    instructions:
      "Given the `AppAction` union, create `NotificationAction` that contains only the actions whose `type` starts with `'notifications/'`. Use `Extract` with a template literal.",
    starterCode: `type AppAction =
  | { type: 'notifications/markRead'; payload: { id: string } }
  | { type: 'notifications/clearAll' }
  | { type: 'auth/login'; payload: { userId: string } }
  | { type: 'auth/logout' }

// Use Extract to keep only the notification actions
type NotificationAction = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<
    NotificationAction,
    | { type: 'notifications/markRead'; payload: { id: string } }
    | { type: 'notifications/clearAll' }
  >>,
]
const a: NotificationAction = { type: 'notifications/clearAll' }
console.log(a)
`,
    hints: [
      '`Extract<Union, Shape>` keeps members assignable to `Shape`.',
      "Use a template literal type `{ type: \\`notifications/\\${string}\\` }` as the shape to match against.",
      "type NotificationAction = Extract<AppAction, { type: `notifications/${string}` }>",
    ],
    solution: `type AppAction =
  | { type: 'notifications/markRead'; payload: { id: string } }
  | { type: 'notifications/clearAll' }
  | { type: 'auth/login'; payload: { userId: string } }
  | { type: 'auth/logout' }

type NotificationAction = Extract<AppAction, { type: \`notifications/\${string}\` }>
`,
  },
]
