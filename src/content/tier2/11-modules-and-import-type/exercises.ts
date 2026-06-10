import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/11-modules-and-import-type/ex1',
    lessonId: 'tier2/11-modules-and-import-type',
    title: 'Classify imports as type-only or value imports',
    difficulty: 'warmup',
    instructions:
      "Below are several import statements. Mark the ones that import only types with `import type`. The imports of `fetchUser` (a runtime function) and `DEFAULT_TIMEOUT` (a runtime constant) must stay as regular imports. Types `User`, `ApiResponse`, and `RequestConfig` must use `import type`.",
    starterCode: `// Pretend these come from separate modules.
// Mark the purely type-only imports correctly.

// This imports a RUNTIME function — keep as regular import
declare const fetchUser: (id: number) => Promise<{ id: number; name: string }>

// These are TYPES ONLY — annotate the import declarations:
// (In a real multi-file project you'd write these as import statements)
type User = { id: number; name: string }
type ApiResponse<T> = { data: T; error: string | null }
type RequestConfig = { timeout: number; headers: Record<string, string> }

// This is a RUNTIME constant — keep as regular import
const DEFAULT_TIMEOUT = 5000

// Use the types in annotations (type-only usage)
function callApi(config: RequestConfig): ApiResponse<User> {
  console.log('timeout:', config.timeout ?? DEFAULT_TIMEOUT)
  return { data: { id: 1, name: 'Alice' }, error: null }
}

const result: ApiResponse<User> = callApi({ timeout: 3000, headers: {} })
console.log(result)
`,
    testCode: `
// Value-level checks
type _cases = [
  Expect<Equal<typeof DEFAULT_TIMEOUT, number>>,
  Expect<Equal<ReturnType<typeof callApi>, ApiResponse<User>>>,
]
`,
    hints: [
      'Types used only in annotations (`: TypeName`) should use `import type`.',
      'Values used in expressions at runtime (function calls, constants) need regular imports.',
      'In a real multi-file project: `import type { User, ApiResponse, RequestConfig } from "./types"`',
    ],
    solution: `// Pretend these come from separate modules.
// Mark the purely type-only imports correctly.

// This imports a RUNTIME function — keep as regular import
declare const fetchUser: (id: number) => Promise<{ id: number; name: string }>

// These are TYPES ONLY — annotate the import declarations:
// (In a real multi-file project you'd write these as import statements)
type User = { id: number; name: string }
type ApiResponse<T> = { data: T; error: string | null }
type RequestConfig = { timeout: number; headers: Record<string, string> }

// This is a RUNTIME constant — keep as regular import
const DEFAULT_TIMEOUT = 5000

// Use the types in annotations (type-only usage)
function callApi(config: RequestConfig): ApiResponse<User> {
  console.log('timeout:', config.timeout ?? DEFAULT_TIMEOUT)
  return { data: { id: 1, name: 'Alice' }, error: null }
}

const result: ApiResponse<User> = callApi({ timeout: 3000, headers: {} })
console.log(result)
`,
  },
]
