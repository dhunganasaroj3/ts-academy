import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/13-strict-flags/ex1',
    lessonId: 'tier2/13-strict-flags',
    title: 'Fix null-unsafe code for strictNullChecks',
    difficulty: 'easy',
    instructions:
      '`getUserEmail` can return `null` when no user is found, but the return type says `string`. Fix the return type annotation, then fix `displayEmail` so it safely handles the possible `null` using optional chaining or a null check.',
    starterCode: `interface User {
  id: number
  email: string
}

const users: User[] = [
  { id: 1, email: 'alice@example.com' },
  { id: 2, email: 'bob@example.com' },
]

// Bug: returns null but is typed as string
function getUserEmail(id: number): string {
  const user = users.find(u => u.id === id)
  return user ? user.email : null  // ❌ null not assignable to string
}

// Bug: no null check before using the result
function displayEmail(id: number): string {
  const email = getUserEmail(id)
  return email.toUpperCase()       // ❌ email might be null
}

console.log(displayEmail(1))
`,
    testCode: `
type _ret = ReturnType<typeof getUserEmail>
type _cases = [
  Expect<Equal<ReturnType<typeof getUserEmail>, string | null>>,
]
console.log(displayEmail(99))  // must not throw, must return a fallback or handle null
`,
    hints: [
      'Change the return type of `getUserEmail` to `string | null`.',
      'In `displayEmail`, use optional chaining `email?.toUpperCase()` or a null check.',
      'Return a fallback string like `\'(no email)\'` when `email` is null.',
    ],
    solution: `interface User {
  id: number
  email: string
}

const users: User[] = [
  { id: 1, email: 'alice@example.com' },
  { id: 2, email: 'bob@example.com' },
]

function getUserEmail(id: number): string | null {
  const user = users.find(u => u.id === id)
  return user ? user.email : null
}

function displayEmail(id: number): string {
  const email = getUserEmail(id)
  return email?.toUpperCase() ?? '(no email)'
}

console.log(displayEmail(1))
`,
  },
  {
    id: 'tier2/13-strict-flags/ex2',
    lessonId: 'tier2/13-strict-flags',
    title: 'Fix strictPropertyInitialization in a class',
    difficulty: 'easy',
    instructions:
      'The `ApiClient` class has two fields that are never assigned in the constructor: `baseUrl` and `apiKey`. Fix the class so it compiles under `strictPropertyInitialization` — both fields must be properly initialized via the constructor (use the shorthand).',
    starterCode: `class ApiClient {
  baseUrl: string   // ❌ not initialized in constructor
  apiKey: string    // ❌ not initialized in constructor

  get(path: string): string {
    return \`GET \${this.baseUrl}\${path} key=\${this.apiKey}\`
  }
}

const client = new ApiClient()
console.log(client.get('/users'))
`,
    testCode: `
// The constructor must accept baseUrl and apiKey
const c = new ApiClient('https://api.example.com', 'secret-key')

type _cases = [
  Expect<Equal<typeof c.baseUrl, string>>,
  Expect<Equal<typeof c.apiKey, string>>,
]

console.log(c.get('/health'))
`,
    hints: [
      'Add a constructor that takes `baseUrl` and `apiKey` as parameters.',
      'Use the constructor shorthand: `constructor(public baseUrl: string, public apiKey: string) {}`',
      'Remove the standalone field declarations once you use the shorthand.',
    ],
    solution: `class ApiClient {
  constructor(
    public baseUrl: string,
    public apiKey: string,
  ) {}

  get(path: string): string {
    return \`GET \${this.baseUrl}\${path} key=\${this.apiKey}\`
  }
}

const client = new ApiClient('https://api.example.com', 'secret-key')
console.log(client.get('/users'))
`,
  },
]
