import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/05-generics-basics/ex1',
    lessonId: 'tier2/05-generics-basics',
    title: 'Implement a typed wrapper',
    difficulty: 'easy',
    instructions:
      'Implement the `wrap` function so it returns `{ value: T }` where T is inferred from the argument. The return type must preserve the exact type — no `any`, no `unknown`.',
    starterCode: `// Implement wrap so TypeScript infers the value type:
function wrap(value: unknown): { value: unknown } {
  return { value }
}
`,
    testCode: `
const wStr = wrap('hello')
const wNum = wrap(42)
const wBool = wrap(true)
const wObj = wrap({ id: 1 })

type _cases = [
  Expect<Equal<typeof wStr, { value: string }>>,
  Expect<Equal<typeof wNum, { value: number }>>,
  Expect<Equal<typeof wBool, { value: boolean }>>,
  Expect<Equal<typeof wObj, { value: { id: number } }>>,
]
`,
    hints: [
      'Add a type parameter `<T>` to the function.',
      'Change the parameter type to `T` and the return type to `{ value: T }`.',
    ],
    solution: `function wrap<T>(value: T): { value: T } {
  return { value }
}
`,
  },
  {
    id: 'tier2/05-generics-basics/ex2',
    lessonId: 'tier2/05-generics-basics',
    title: 'Generic ApiResponse type',
    difficulty: 'easy',
    instructions:
      'Define a generic `ApiResponse<T>` interface with three fields: `data: T`, `status: number`, and `message: string`. Then type the two variables so TypeScript knows their shapes.',
    starterCode: `// Define this:
type ApiResponse<T> = unknown

interface User { id: number; name: string }
interface Post { id: number; title: string; body: string }

// Type these using ApiResponse<...>:
declare const userResponse: unknown
declare const postsResponse: unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<typeof userResponse, ApiResponse<User>>>,
  Expect<Equal<typeof postsResponse, ApiResponse<Post[]>>>,
  Expect<Equal<ApiResponse<User>['data'], User>>,
  Expect<Equal<ApiResponse<User>['status'], number>>,
  Expect<Equal<ApiResponse<User>['message'], string>>,
]
`,
    hints: [
      'An interface can have a type parameter: `interface ApiResponse<T> { ... }`.',
      'The three fields are `data: T`, `status: number`, and `message: string`.',
      'Declare the variables as `ApiResponse<User>` and `ApiResponse<Post[]>`.',
    ],
    solution: `interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

interface User { id: number; name: string }
interface Post { id: number; title: string; body: string }

declare const userResponse: ApiResponse<User>
declare const postsResponse: ApiResponse<Post[]>
`,
  },
]
