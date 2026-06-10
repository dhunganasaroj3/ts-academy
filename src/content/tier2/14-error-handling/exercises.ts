import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/14-error-handling/ex1',
    lessonId: 'tier2/14-error-handling',
    title: 'Narrow errors safely in a catch block',
    difficulty: 'easy',
    instructions:
      'Complete the `handleError` function so it: (1) returns the `message` string if `err` is an `Error`, (2) returns `"API error: <code>"` if `err` is an `ApiError` (use the provided type guard), and (3) returns `"Unknown error"` otherwise.',
    starterCode: `interface ApiError {
  code: string
  message: string
}

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value
  )
}

// Complete this function — err is unknown
function handleError(err: unknown): string {
  // Your narrowing logic here
  return 'Unknown error'
}

// Tests:
try { throw new Error('Connection refused') } catch (e) { console.log(handleError(e)) }
try { throw { code: 'NOT_FOUND', message: 'Resource missing' } } catch (e) { console.log(handleError(e)) }
try { throw 'raw string error' } catch (e) { console.log(handleError(e)) }
`,
    testCode: `
// These must all type-check:
const _a: string = handleError(new Error('test'))
const _b: string = handleError({ code: 'X', message: 'y' })
const _c: string = handleError('oops')

type _cases = [
  Expect<Equal<ReturnType<typeof handleError>, string>>,
]
`,
    hints: [
      'Check `err instanceof Error` first, then use `isApiError(err)`, then fall through.',
      'Inside `if (err instanceof Error)`, `err.message` is available. Inside `if (isApiError(err))`, use `err.code`.',
      'Return the appropriate string in each branch. The final `else` returns "Unknown error".',
    ],
    solution: `interface ApiError {
  code: string
  message: string
}

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value
  )
}

function handleError(err: unknown): string {
  if (err instanceof Error) {
    return err.message
  } else if (isApiError(err)) {
    return \`API error: \${err.code}\`
  } else {
    return 'Unknown error'
  }
}

try { throw new Error('Connection refused') } catch (e) { console.log(handleError(e)) }
try { throw { code: 'NOT_FOUND', message: 'Resource missing' } } catch (e) { console.log(handleError(e)) }
try { throw 'raw string error' } catch (e) { console.log(handleError(e)) }
`,
  },
  {
    id: 'tier2/14-error-handling/ex2',
    lessonId: 'tier2/14-error-handling',
    title: 'Implement a typed Result wrapper',
    difficulty: 'medium',
    instructions:
      'Implement the `Result<T, E>` type and a `tryCatch` function that wraps a synchronous operation in a `Result`. Then implement `parseNumber` using `tryCatch` — it should return `{ ok: true, value: number }` on success and `{ ok: false, error: Error }` on failure (when input is not a valid number).',
    starterCode: `// 1. Define the Result type
type Result<T, E = Error> = unknown  // replace unknown with the discriminated union

// 2. Implement tryCatch
function tryCatch<T>(fn: () => T): Result<T, Error> {
  // wrap fn() in a try/catch and return the appropriate Result variant
  return { ok: true, value: fn() } as Result<T, Error>
}

// 3. Use tryCatch to implement parseNumber
function parseNumber(input: string): Result<number, Error> {
  return tryCatch(() => {
    const n = Number(input)
    if (isNaN(n)) throw new Error(\`"\${input}" is not a valid number\`)
    return n
  })
}

console.log(parseNumber('42'))
console.log(parseNumber('abc'))
`,
    testCode: `
const good = parseNumber('100')
const bad  = parseNumber('nope')

type _cases = [
  Expect<Equal<Result<number, Error>,
    | { ok: true; value: number }
    | { ok: false; error: Error }
  >>,
]

// good must have value accessible via narrowing
if (good.ok) {
  const _v: number = good.value
}

// bad must have error accessible via narrowing
if (!bad.ok) {
  const _e: Error = bad.error
}

console.log(good.ok ? good.value : bad.error.message)
`,
    hints: [
      '`Result<T, E>` is a discriminated union: `{ ok: true; value: T } | { ok: false; error: E }`.',
      'In `tryCatch`, wrap the `fn()` call in a try/catch: success returns `{ ok: true, value }`, catch returns `{ ok: false, error }`.',
      'Make sure to cast `err` to `Error` in the catch (or check `instanceof Error`) since catch gives `unknown`.',
    ],
    solution: `type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

function tryCatch<T>(fn: () => T): Result<T, Error> {
  try {
    return { ok: true, value: fn() }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

function parseNumber(input: string): Result<number, Error> {
  return tryCatch(() => {
    const n = Number(input)
    if (isNaN(n)) throw new Error(\`"\${input}" is not a valid number\`)
    return n
  })
}

console.log(parseNumber('42'))
console.log(parseNumber('abc'))
`,
  },
]
