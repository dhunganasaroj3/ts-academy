# Typed Error Handling

In JavaScript you `throw` anything — a string, a number, an object — and `catch` receives it typed as `any`. TypeScript can't know what was thrown. This lesson covers the patterns that make error handling explicit, safe, and maintainable.

## unknown in catch — the right default

With `useUnknownInCatchVariables: true` (enabled by `strict: true`), the catch variable is `unknown`. This forces you to narrow before using it:

```ts playground
function riskyParse(json: string): unknown {
  return JSON.parse(json)  // throws SyntaxError on bad input
}

try {
  riskyParse('{ bad json }')
} catch (err) {
  // err is unknown — you must narrow it
  if (err instanceof Error) {
    console.log('Error name:', err.name)
    console.log('Message:', err.message)
  } else {
    // Someone threw a non-Error (string, object, etc.)
    console.log('Unknown throw:', String(err))
  }
}
```

Before `useUnknownInCatchVariables`, catch variables were `any` — meaning you could write `err.message` and get no error even when someone had thrown a plain string. With `unknown`, TypeScript forces you to handle both `Error` and non-`Error` throws.

## Narrowing errors: instanceof and custom error classes

Custom error classes extend `Error` and enable `instanceof` discrimination:

```ts playground
class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message)
    this.name = 'HttpError'
    // Fix prototype chain in environments that transpile classes:
    Object.setPrototypeOf(this, HttpError.prototype)
  }
}

class ValidationError extends Error {
  constructor(
    public readonly fields: Record<string, string>,
    message: string,
  ) {
    super(message)
    this.name = 'ValidationError'
    Object.setPrototypeOf(this, ValidationError.prototype)
  }
}

function processRequest(): void {
  throw new HttpError(404, 'Not found')
}

try {
  processRequest()
} catch (err) {
  if (err instanceof HttpError) {
    console.log(`HTTP ${err.statusCode}: ${err.message}`)
  } else if (err instanceof ValidationError) {
    console.log('Validation failed:', err.fields)
  } else if (err instanceof Error) {
    console.log('Unexpected error:', err.message)
  } else {
    console.log('Non-error thrown:', err)
  }
}
```

`Object.setPrototypeOf` is necessary when targeting ES5 — without it, `instanceof` checks fail because class extension breaks the prototype chain in transpiled output.

## Error type guards

For errors that don't extend `Error` (e.g., plain objects from an API), write a type guard:

```ts playground
interface ApiError {
  code: string
  message: string
  details?: Record<string, string[]>
}

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value &&
    typeof (value as ApiError).code === 'string' &&
    typeof (value as ApiError).message === 'string'
  )
}

try {
  // Imagine this came from a fetch() call that returned an error object
  const mockApiResponse: unknown = { code: 'USER_NOT_FOUND', message: 'No such user' }
  throw mockApiResponse
} catch (err) {
  if (isApiError(err)) {
    console.log(`API Error [${err.code}]: ${err.message}`)
  } else if (err instanceof Error) {
    console.log('JS Error:', err.message)
  }
}
```

## The Result pattern vs exceptions

Exceptions are invisible in function signatures — callers don't know a function can throw without reading its source. The **Result pattern** makes errors explicit in the return type:

```ts playground
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

function parseJson<T>(input: string): Result<T> {
  try {
    const value = JSON.parse(input) as T
    return { ok: true, value }
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err))
    return { ok: false, error }
  }
}

const r1 = parseJson<{ name: string }>('{"name":"Alice"}')
const r2 = parseJson<{ name: string }>('{bad}')

if (r1.ok) {
  console.log('Parsed:', r1.value.name)   // TypeScript knows value exists
} else {
  console.log('Failed:', r1.error.message)
}

if (!r2.ok) {
  console.log('Parse error:', r2.error.message)
}
```

The discriminated union on `ok` means TypeScript narrows automatically: inside `if (r.ok)`, `r.value` is available and `r.error` is not, and vice versa. No try/catch needed at the call site.

When to use Result vs exceptions:
- **Exceptions** — for truly unexpected errors (programmer bugs, network failures in middleware).
- **Result** — for expected failure modes that callers should handle (validation, parsing, not-found lookups).

## Typing rejected promises — you can't, and what to do

TypeScript cannot type the rejection reason of a `Promise`. The rejection type is always `unknown` (or `any` before `useUnknownInCatchVariables`):

```ts playground
// Promise<T> only types the RESOLVED value.
// The rejection reason is untyped — TypeScript can't track what throw() sends.

async function fetchUser(id: number): Promise<{ name: string }> {
  // If this throws, the rejection is 'unknown' — TypeScript has no Promise<T, E>
  if (id <= 0) throw new Error('Invalid ID')
  return { name: 'Alice' }
}

// Strategy 1: handle in catch and rethrow a typed error
async function safeGetUser(id: number): Promise<{ name: string } | null> {
  try {
    return await fetchUser(id)
  } catch (err) {
    if (err instanceof Error) console.error(err.message)
    return null
  }
}

// Strategy 2: return Result from the async function
async function getUser(id: number): Promise<Result<{ name: string }>> {
  try {
    const user = await fetchUser(id)
    return { ok: true, value: user }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err : new Error(String(err)) }
  }
}

type Result<T> = { ok: true; value: T } | { ok: false; error: Error }

safeGetUser(1).then(u => console.log(u))
getUser(-1).then(r => console.log(r.ok ? r.value : r.error.message))
```

## API error shape modeling with discriminated unions

Real APIs return structured errors. Model them as discriminated unions so every handler knows what it's dealing with:

```ts playground
type ApiResult<T> =
  | { status: 'success'; data: T }
  | { status: 'not_found'; message: string }
  | { status: 'unauthorized' }
  | { status: 'validation_error'; fields: Record<string, string[]> }

function handleApiResult<T>(result: ApiResult<T>): void {
  switch (result.status) {
    case 'success':
      console.log('Data:', result.data)
      break
    case 'not_found':
      console.log('404:', result.message)
      break
    case 'unauthorized':
      console.log('401: Please log in')
      break
    case 'validation_error':
      console.log('422:', result.fields)
      break
  }
}

const success: ApiResult<{ id: number }> = { status: 'success', data: { id: 1 } }
const notFound: ApiResult<never> = { status: 'not_found', message: 'User not found' }

handleApiResult(success)
handleApiResult(notFound)
```

## Where you'll see this in real apps

- **fetch() wrappers** — every production fetch wrapper checks `response.ok` and throws or returns a `Result`; the error is modeled as a discriminated union of status shapes.
- **React Query / SWR error field** — the `error` returned by `useQuery` is typed; you pattern-match on it using `instanceof` or a type guard.
- **tRPC** — procedure errors are typed `TRPCError` with a `code` field; clients narrow on the code using `instanceof` checks.
- **Zod / validation libraries** — validation failures return structured error shapes (Zod's `ZodError` has an `issues` array); these map perfectly to the `validation_error` discriminant pattern.
- **Result types in functional codebases** — libraries like `neverthrow` or `fp-ts` ship typed `Result`/`Either` types; understanding the plain version here lets you adopt them naturally.

## Recap

- With `useUnknownInCatchVariables`, `err` in catch is `unknown` — narrow with `instanceof Error` before accessing `.message`.
- Custom error classes extend `Error`; `Object.setPrototypeOf` fixes `instanceof` in transpiled ES5.
- Write type guard functions (`isApiError(v): v is ApiError`) for error shapes that don't extend `Error`.
- The `Result<T, E>` pattern makes errors explicit in the return type — use for expected failures.
- TypeScript cannot type promise rejection reasons; return `Promise<Result<T>>` instead of relying on rejections for expected errors.
- Model API error shapes as discriminated unions on a `status` or `type` field.
