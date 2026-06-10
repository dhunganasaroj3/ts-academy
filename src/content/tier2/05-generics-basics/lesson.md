# Generics I — Basics

JavaScript functions can work on values of any type — you write `function identity(x) { return x }` and it handles strings, numbers, objects, anything. The problem is that TypeScript infers the return as `any`, losing all type information. Generics solve this: they let you write one function that works for any type *and* preserves type relationships between inputs and outputs.

## The identity problem

```ts playground
// Without generics — TypeScript loses the type:
function identityAny(x: any): any {
  return x
}
const result1 = identityAny('hello')
// result1 is 'any' — hover to confirm. You've lost string.

// With a generic — TypeScript remembers:
function identity<T>(x: T): T {
  return x
}
const result2 = identity('hello')
// result2 is 'string' — TypeScript inferred T = string from the argument.
// Try identity(42), identity(true), identity({ name: 'Alice' })

console.log(result2.toUpperCase())  // ✅ TypeScript knows .toUpperCase() is valid
```

`T` is a **type parameter** — a placeholder that TypeScript fills in at the call site by inferring from the argument. The return type `T` then matches whatever `T` was inferred to be.

## Inference from arguments

You almost never have to write the type argument explicitly — TypeScript infers it:

```ts playground
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}

const n = first([1, 2, 3])       // T inferred as number → n: number | undefined
const s = first(['a', 'b'])      // T inferred as string → s: string | undefined
const u = first([])              // T inferred as never  → u: never | undefined

console.log(n, s, u)
// Hover the variables to verify the inferred types.
```

TypeScript infers `T` from the element type of the array passed in. You could write `first<number>([1, 2, 3])` explicitly, but you rarely need to.

## Generic type aliases and interfaces

Generics aren't just for functions. Type aliases and interfaces can be generic too:

```ts playground
// A generic wrapper for async API responses:
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

// A Result type — TypeScript's answer to try/catch without exceptions:
type Result<T, E = Error> = 
  | { ok: true;  value: T }
  | { ok: false; error: E }

// Usage:
const userResponse: ApiResponse<{ id: number; name: string }> = {
  data: { id: 1, name: 'Alice' },
  status: 200,
  message: 'OK',
}

const result: Result<number> = { ok: true, value: 42 }
if (result.ok) {
  console.log('Got:', result.value * 2)
} else {
  console.error('Error:', result.error.message)
}
```

`ApiResponse<User>`, `ApiResponse<Post[]>`, `ApiResponse<void>` — one interface works for all.

## Multiple type parameters

A function or type can have multiple type parameters:

```ts playground
// Map from one type to another — like Array.map but explicit:
function mapMaybe<T, U>(value: T | null, fn: (v: T) => U): U | null {
  if (value === null) return null
  return fn(value)
}

const upper = mapMaybe('hello', s => s.toUpperCase())  // string | null
const length = mapMaybe(null, (s: string) => s.length) // number | null

console.log(upper, length)
```

TypeScript infers both `T` and `U` from the arguments.

## A React hook-shaped example: `useFetch<T>`

Generics are the backbone of typed hooks:

```ts playground
// Simulating a typed React-style hook (no actual React needed):
interface FetchResult<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

// The hook is generic — T is the shape of the fetched data:
declare function useFetch<T>(url: string): FetchResult<T>

interface Post {
  id: number
  title: string
  body: string
}

// Caller specifies T; hook's return type is fully typed:
const { data, loading, error } = useFetch<Post>('/api/posts/1')

if (data !== null) {
  // data is Post here — full autocomplete:
  console.log(data.title)  // ✅
}

console.log('loading:', loading, '| error:', error)
```

Without the generic, `data` would be `unknown` or `any`, and you'd lose all type safety on the returned values.

## Common beginner mistakes

Over-genericizing is a real trap. A generic type parameter should be used **at least twice** in a signature — once as input and once as output (or in a constraint). If T appears only once, a simpler type suffices:

```ts playground
// ❌ Over-generic — T is used once and adds nothing:
function logValue<T>(value: T): void {
  console.log(value)
}
// Better: function logValue(value: unknown): void

// ✅ Correct — T connects input and output:
function wrap<T>(value: T): { wrapped: T } {
  return { wrapped: value }
}

const wrapped = wrap(42)   // { wrapped: number }
console.log(wrapped.wrapped + 1)
```

If `T` only appears once, replace it with `unknown`, `object`, or a specific type.

## Where you'll see this in real apps

- **TanStack Query / SWR** — `useQuery<Post>('/api/post/1')` gives you fully-typed `data: Post | undefined`. The entire library is built on generics threading the response type through hooks, caches, and components.
- **Axios / Fetch wrappers** — `axios.get<Post[]>('/api/posts')` returns `AxiosResponse<Post[]>`, so `response.data` is `Post[]` not `any`.
- **Result/Option types** — Rust-inspired `Result<T, E>` is used in typed error handling libraries (neverthrow, oxide-ts) to avoid `throw` in favor of typed returns.
- **React's `useState` / `useRef`** — `useState<User | null>(null)` gives you `[User | null, Dispatch<SetStateAction<User | null>>]`. The generic is the state shape.
- **Generic event emitters** — `EventEmitter<{ userCreated: User; postDeleted: Post }>` where each event maps to its payload type via a generic index.
- **Collection utilities** — Lodash's `_.groupBy<T>`, `_.sortBy<T>` etc. are generic; knowing generics lets you read their types and write your own with the same pattern.

## Recap

- A type parameter `<T>` is a placeholder filled in by inference at the call site.
- TypeScript infers `T` from the function arguments — you rarely need to specify it explicitly.
- Generic interfaces and type aliases (`ApiResponse<T>`, `Result<T, E>`) are the standard way to model typed wrappers.
- Multiple type parameters are allowed: `<T, U>` connects different parts of the signature.
- A type parameter used only once is a code smell — prefer `unknown` or a concrete type instead.
