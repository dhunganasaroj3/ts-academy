# Discriminated Unions

In JavaScript, state machines and network requests are typically tracked with loose objects: `{ status: 'loading' }` or `{ status: 'success', data: [...] }`. TypeScript lets you encode the *relationship* between the status and the other fields into the type system itself — so the compiler guarantees you can never access `data` when the status is `'error'`. That's the discriminated union pattern.

## The core idea: one shared literal field

A discriminated union is a union of object types where every member shares a property with a *unique literal type*. TypeScript calls that shared property the **discriminant**:

```ts playground
type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }

// TypeScript knows: if status === 'success', data is available.
function renderState(state: RequestState<string[]>) {
  if (state.status === 'success') {
    console.log('Items:', state.data.join(', '))   // ✅ data is string[]
  } else if (state.status === 'error') {
    console.log('Error:', state.error)              // ✅ error is string
  } else {
    console.log('Status:', state.status)
  }
}

renderState({ status: 'success', data: ['Alice', 'Bob'] })
renderState({ status: 'error', error: 'Not found' })
renderState({ status: 'loading' })
```

Without the discriminant, you'd have `data?: string[] | undefined` and `error?: string | undefined` on a single flat object — and you'd have no idea whether `data` is absent because the request is loading or because it failed.

## switch narrowing: the most readable pattern

`switch` on the discriminant is idiomatic for dispatch:

```ts playground
type Shape =
  | { kind: 'circle';    radius: number }
  | { kind: 'rectangle'; width: number; height: number }
  | { kind: 'triangle';  base: number;  height: number }

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2    // shape is { kind: 'circle'; radius: number }
    case 'rectangle':
      return shape.width * shape.height      // shape is { kind: 'rectangle'; ... }
    case 'triangle':
      return 0.5 * shape.base * shape.height // shape is { kind: 'triangle'; ... }
  }
}

console.log(area({ kind: 'circle', radius: 5 }).toFixed(2))
console.log(area({ kind: 'rectangle', width: 4, height: 6 }))
```

Notice that inside each `case`, TypeScript has narrowed to exactly the right member — you get full autocomplete on the specific fields.

## Redux-style actions

This is the pattern that makes Redux type-safe. Every action has a `type` discriminant, and the reducer switches on it:

```ts playground
type CartAction =
  | { type: 'cart/addItem';    item: { id: string; name: string; price: number } }
  | { type: 'cart/removeItem'; itemId: string }
  | { type: 'cart/clear' }

interface CartState {
  items: { id: string; name: string; price: number }[]
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'cart/addItem':
      return { items: [...state.items, action.item] }  // action.item is typed
    case 'cart/removeItem':
      return { items: state.items.filter(i => i.id !== action.itemId) }
    case 'cart/clear':
      return { items: [] }
  }
}

const initial: CartState = { items: [] }
const next = cartReducer(initial, {
  type: 'cart/addItem',
  item: { id: '1', name: 'Widget', price: 9.99 },
})
console.log('Cart has', next.items.length, 'item(s)')
```

## Making impossible states unrepresentable

The real superpower: if you model state poorly, you allow combinations that your app can never actually be in. Discriminated unions eliminate whole classes of bugs:

```ts playground
// BAD — allows impossible combinations:
interface LooseFetchState {
  isLoading: boolean
  data?: string[]
  error?: Error
  // What does isLoading=true + data=[...] + error=Error mean?! Nonsense.
}

// GOOD — every combination is meaningful and exclusive:
type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error';   error: Error }

// Usage — impossible states simply don't exist in the type:
function getMessage(state: FetchState<string[]>): string {
  switch (state.status) {
    case 'idle':    return 'Ready to fetch'
    case 'loading': return 'Loading…'
    case 'success': return `Got ${state.data.length} items`
    case 'error':   return `Failed: ${state.error.message}`
  }
}

console.log(getMessage({ status: 'idle' }))
console.log(getMessage({ status: 'success', data: ['a', 'b', 'c'] }))
```

Notice the `switch` has no `default` — TypeScript knows all four cases are covered and the function always returns. If you later add a fifth `status` without updating `getMessage`, TypeScript will error.

## Exhaustiveness checking with `never`

To be sure you've handled every case, add a never-check in the `default` branch:

```ts playground
type Color = 'red' | 'green' | 'blue'

function describe(c: Color): string {
  switch (c) {
    case 'red':   return 'Stop'
    case 'green': return 'Go'
    case 'blue':  return 'Caution'
    default: {
      // If you add 'yellow' to Color and forget this function,
      // the compiler flags the line below because c would be 'yellow', not never.
      const _exhaustive: never = c
      return _exhaustive
    }
  }
}

console.log(describe('red'))
// Try adding 'yellow' to Color above and watch the error appear below.
```

## Where you'll see this in real apps

- **React async state** — TanStack Query, SWR, and Redux Toolkit all model fetch state with a discriminated union under the hood: `isLoading / isError / isSuccess` flags are the runtime face of this pattern.
- **Redux Toolkit** — every `createSlice` action has a `type` string discriminant; the generated types form a discriminated union that the reducer narrows via `switch`.
- **WebSocket message routing** — a server sends different message shapes; a discriminant like `{ type: 'chat.message'; body }` vs `{ type: 'user.join'; userId }` routes handling cleanly.
- **Form validation state** — `{ state: 'valid'; value: T } | { state: 'invalid'; errors: string[] }` prevents accessing `value` before validation passes.
- **xstate / state machines** — the entire library is built around discriminated unions for states and events; knowing the pattern lets you read and write machine types fluently.
- **API response envelopes** — `{ success: true; data: T } | { success: false; error: ApiError }` is the JSON:API and GraphQL error pattern, typed safely.

## Recap

- A discriminated union has a shared **literal property** (the discriminant) that uniquely identifies each member.
- TypeScript narrows to the exact member when you check the discriminant in an `if` or `switch`.
- The pattern makes **impossible states unrepresentable** — the type system prevents combinations your logic can't handle.
- Redux actions, fetch states, and WebSocket messages are all everyday discriminated unions.
- Add an exhaustiveness check (`const _: never = x`) in a `default` branch to ensure future members are handled.
