# Utility Types II — Unions & Functions

The previous lesson covered object-shaping utilities. TypeScript also ships utilities that operate on **union types** and **function types** — letting you derive new types from things you don't control: third-party functions, async return values, action unions from Redux.

## Exclude and Extract

`Exclude<T, U>` removes union members that are assignable to `U`. `Extract<T, U>` keeps only the members that are assignable to `U`.

```ts playground
type Status = 'pending' | 'loading' | 'success' | 'error'

// Drop the transient states — keep only settled ones
type SettledStatus = Exclude<Status, 'pending' | 'loading'>
// 'success' | 'error'

// Keep only the transient states
type LoadingStatus = Extract<Status, 'pending' | 'loading'>
// 'pending' | 'loading'

const s: SettledStatus = 'success'
// const bad: SettledStatus = 'pending'  // ❌ pending was excluded

console.log(s)
```

## NonNullable

`NonNullable<T>` removes `null` and `undefined` from a union — the typed equivalent of a truthiness check.

```ts playground
type MaybeUser = { id: number; name: string } | null | undefined

type User = NonNullable<MaybeUser>
// { id: number; name: string }

function greet(user: MaybeUser): string {
  if (user == null) return 'Guest'
  // After the guard, user is NonNullable<MaybeUser> — TypeScript narrows automatically.
  // But NonNullable is useful when you want to name that narrowed type.
  return `Hello, ${user.name}`
}

console.log(greet(null))
console.log(greet({ id: 1, name: 'Alice' }))
```

## Parameters and ReturnType

These let you **derive types from functions you don't own** — extracting type information from their signatures.

```ts playground
// A function from a third-party library — you can't change it
declare function fetchUser(id: number, options: { cache: boolean }): Promise<{ name: string; email: string }>

// Derive its parameter types and return type without copying
type FetchParams = Parameters<typeof fetchUser>
// [id: number, options: { cache: boolean }]

type FetchReturn = ReturnType<typeof fetchUser>
// Promise<{ name: string; email: string }>

// Real use: build a wrapper that accepts the same arguments
function cachedFetch(...args: FetchParams): FetchReturn {
  console.log('cache check, then:', args)
  return fetchUser(...args)
}

console.log('FetchParams and FetchReturn derived without duplication')
```

When a library updates its function signature, your wrapper automatically stays in sync — no manual type copying.

## ConstructorParameters and InstanceType

The constructor equivalents: derive parameter types of a class constructor, or the instance type produced by `new`.

```ts playground
class HttpClient {
  constructor(
    public baseUrl: string,
    public timeout: number,
    public apiKey: string,
  ) {}

  get(path: string) {
    return `GET ${this.baseUrl}${path}`
  }
}

type ClientArgs = ConstructorParameters<typeof HttpClient>
// [baseUrl: string, timeout: number, apiKey: string]

type Client = InstanceType<typeof HttpClient>
// HttpClient

// Useful in factory functions that accept the same args as the class
function createClient(...args: ClientArgs): Client {
  return new HttpClient(...args)
}

const client = createClient('https://api.example.com', 5000, 'secret')
console.log(client.get('/users'))
```

## Awaited

`Awaited<T>` unwraps `Promise` chains — it recursively unwraps until it hits the resolved value type.

```ts playground
type A = Awaited<Promise<string>>
// string

type B = Awaited<Promise<Promise<number>>>
// number  (unwraps both levels)

async function loadUser(): Promise<{ id: number; name: string }> {
  return { id: 1, name: 'Alice' }
}

// Derive the resolved type without an explicit annotation
type ResolvedUser = Awaited<ReturnType<typeof loadUser>>
// { id: number; name: string }

const user: ResolvedUser = { id: 1, name: 'Alice' }
console.log(user)
```

`Awaited` is what React Query, SWR, and tRPC use internally to unwrap the resolver's return type so they can infer what `data` contains.

## Filtering action unions with Extract

A real-world Redux pattern: your action union has many shapes, but a specific reducer only handles a subset.

```ts playground
type AppAction =
  | { type: 'user/login'; payload: { userId: string } }
  | { type: 'user/logout' }
  | { type: 'cart/addItem'; payload: { itemId: string; qty: number } }
  | { type: 'cart/clearCart' }

// This reducer only handles cart actions
type CartAction = Extract<AppAction, { type: `cart/${string}` }>
// { type: 'cart/addItem'; ... } | { type: 'cart/clearCart' }

function cartReducer(state: string[], action: CartAction): string[] {
  switch (action.type) {
    case 'cart/addItem': return [...state, action.payload.itemId]
    case 'cart/clearCart': return []
  }
}

console.log(cartReducer([], { type: 'cart/addItem', payload: { itemId: 'abc', qty: 1 } }))
```

## Where you'll see this in real apps

- **Wrapping third-party functions** — `Parameters<typeof someLib.fn>` lets you write wrapper functions that stay in sync when the library updates, without manually copying the signature.
- **React Query / SWR** — `Awaited<ReturnType<typeof queryFn>>` is how these libraries infer the type of `data` returned by a query.
- **Redux Toolkit** — action slice types use `Extract` to derive the subset of `AppAction` each reducer cares about.
- **Filtering union variants** — `Exclude<Status, 'loading'>` in UI components that only render when data is settled.
- **tRPC routers** — `InstanceType<typeof SomeRouter>` extracts the procedure types from a router class.
- **Decorator / middleware patterns** — `Parameters` and `ReturnType` are the backbone of typed higher-order function wrappers.

## Recap

- `Exclude<T, U>` — remove matching union members; `Extract<T, U>` — keep matching members.
- `NonNullable<T>` — strip `null` and `undefined` from a union.
- `Parameters<F>` / `ReturnType<F>` — derive argument tuple and return type from any function type.
- `ConstructorParameters<C>` / `InstanceType<C>` — same for class constructors.
- `Awaited<T>` — recursively unwrap `Promise<T>` to the resolved value type.
- Combine them: `Awaited<ReturnType<typeof fn>>` is idiomatic for deriving async result types.
