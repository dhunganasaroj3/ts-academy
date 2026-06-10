# any, unknown, never, void

JavaScript has no type system — every value can be anything. TypeScript has four special types that model that dynamic world: `any`, `unknown`, `never`, and `void`. They look similar on the surface but have very different safety guarantees.

## `any` — the off-switch

`any` tells TypeScript "stop checking this value." You can read any property, call it, assign it anywhere. It is JavaScript-mode inside TypeScript:

```ts playground
let data: any = JSON.parse('{"count": 1}')

// No errors — TypeScript trusts you completely.
data.count
data.nonExistent.deeply.nested
data()
const n: number = data   // assignable to anything

console.log('any lets you do literally anything — carefully!')
```

The danger is that `any` **spreads**. Once a value is `any`, every property you access is `any`, every return value is `any`. A single `any` can silently infect an entire call chain, and real bugs slip through without a sound. Avoid `any` except as a temporary migration escape hatch.

## `unknown` — the safe any

`unknown` is also "I don't know what this is", but the compiler refuses to let you *use* it until you prove what it is through narrowing:

```ts playground
let raw: unknown = JSON.parse('{"count": 42}')

// These would all error — uncomment to see:
// raw.count          // ❌ can't access props on unknown
// const n: number = raw  // ❌ can't assign to number

// You MUST narrow first:
if (typeof raw === 'object' && raw !== null && 'count' in raw) {
  const obj = raw as { count: number }
  console.log('count:', obj.count)
}
```

The **golden rule for catch blocks** (since TypeScript 4.0 with `useUnknownInCatchVariables`): the caught error is `unknown`, not `any`. Always narrow before using it:

```ts playground
function riskyOp(): number {
  throw new Error('boom')
}

try {
  riskyOp()
} catch (err) {
  // err is unknown — you must check before accessing .message
  if (err instanceof Error) {
    console.log('Caught:', err.message)
  } else {
    console.log('Caught non-Error:', String(err))
  }
}
```

## `never` — the impossible type

`never` is the type of a value that can **never exist**. A function that always throws has return type `never`. A branch that TypeScript can prove is unreachable gets type `never`:

```ts playground
function fail(message: string): never {
  throw new Error(message)
}

// Exhaustiveness check: if you add a new case to Status
// and forget to handle it here, TypeScript errors.
type Status = 'pending' | 'done' | 'error'

function describe(s: Status): string {
  switch (s) {
    case 'pending': return 'Waiting…'
    case 'done':    return 'Finished!'
    case 'error':   return 'Something went wrong'
    default: {
      const _exhaustive: never = s  // errors if a case is missing
      return _exhaustive
    }
  }
}

console.log(describe('done'))
```

You'll see exhaustiveness checks like this in every well-typed Redux reducer and state machine.

## `void` — "I don't care about the return value"

`void` means the function's return value should not be used. It is not the same as `never`: a `void` function *does return* (with `undefined`), it just signals "discard this":

```ts playground
// Classic void: event handlers, side-effect-only callbacks
function logMessage(msg: string): void {
  console.log(`[LOG] ${msg}`)
  // No return needed — implicitly returns undefined
}

// Arrays of callbacks typed as () => void can actually return values —
// TypeScript just says "the caller shouldn't use the return".
const fns: Array<() => void> = [
  () => 42,         // ✅ — void means the caller ignores it
  () => 'hello',    // ✅
]

logMessage('hello world')
```

> **Key distinction:** `void` means "return value is irrelevant"; `never` means "this code never reaches a return at all".

## Where you'll see this in real apps

- **`any`** — legacy migration: `// @ts-ignore` and `any` casts let you migrate a JS codebase file-by-file. The goal is to remove them once the surrounding code is typed.
- **`unknown`** — `catch (err)` in modern TypeScript; `JSON.parse()` results before validation; third-party API responses before you've defined their types.
- **`never`** — exhaustiveness checks in discriminated union `switch` statements; `Redux` reducers that must handle every action type; conditional types that bottom out (covered in tier 3).
- **`void`** — `addEventListener` callbacks; `Array.forEach` callbacks; `useEffect` cleanup; any function whose return value the caller will never use.

## Recap

- `any` disables type checking — it spreads and silently hides bugs. Use sparingly.
- `unknown` is the safe alternative: you must narrow it before you can use it.
- `never` is the type of impossible values — useful for exhaustiveness checks and always-throwing functions.
- `void` signals "return value is intentionally unused" — the function still returns `undefined`.
