# Type Guards & Assertion Functions

The built-in narrowing techniques (`typeof`, `instanceof`, `in`) handle most cases, but sometimes TypeScript's control-flow analysis can't follow your logic — especially inside callbacks or when validating data from an external source like `JSON.parse()` or an API response. User-defined type guards and assertion functions let you teach TypeScript about checks you're performing yourself.

## User-defined type guards: `x is T`

A type guard is a function whose return type is the special form `param is Type`. When the function returns `true`, TypeScript narrows `param` to `Type` in the true branch:

```ts playground
interface Cat { meow(): void; name: string }
interface Dog { bark(): void; name: string }

// A user-defined type guard:
function isCat(pet: Cat | Dog): pet is Cat {
  return 'meow' in pet
}

function greet(pet: Cat | Dog): string {
  if (isCat(pet)) {
    pet.meow()           // pet: Cat ✅
    return `Meow, ${pet.name}`
  } else {
    pet.bark()           // pet: Dog ✅
    return `Woof, ${pet.name}`
  }
}

const cat: Cat = { name: 'Whiskers', meow: () => console.log('meow') }
console.log(greet(cat))
```

The `pet is Cat` return type is the *contract* you're making with TypeScript: "trust me, if this function returns true, the value is a `Cat`."

## Validating unknown API data

The most important real-world use: you get data as `unknown` (from `JSON.parse`, `fetch`, or an `any`-typed library), and you need to validate it before using it safely:

```ts playground
interface ApiUser {
  id: number
  name: string
  email: string
}

function isApiUser(value: unknown): value is ApiUser {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { id: unknown }).id === 'number' &&
    typeof (value as { name: unknown }).name === 'string' &&
    typeof (value as { email: unknown }).email === 'string'
  )
}

// Simulate data from an API:
const raw: unknown = JSON.parse('{"id": 1, "name": "Alice", "email": "alice@example.com"}')

if (isApiUser(raw)) {
  // raw is ApiUser here:
  console.log(`User: ${raw.name} <${raw.email}>`)
} else {
  console.log('Invalid user data')
}
```

This is exactly how libraries like `zod` work under the hood — they generate the `isT` check for you and expose `.safeParse()` which returns a discriminated union.

## The "lying guard" risk — write them honestly

Type guards let you make promises TypeScript can't verify. If you lie, you break type safety without any compile-time warning:

```ts playground
// DON'T do this — this guard always returns true regardless of shape:
function isAlwaysApiUser(value: unknown): value is ApiUser {
  return true  // ❌ lies — unsafe even if it compiles
}

// Your intent should be the actual runtime check.
// When you write a guard: check EVERY required property.
function isApiUserSafe(value: unknown): value is ApiUser {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.id === 'number' &&
    typeof v.name === 'string' &&
    typeof v.email === 'string'
  )
}

const data: unknown = { id: 1, name: 'Bob', email: 'bob@example.com' }
console.log(isApiUserSafe(data))
```

## Type guards in array methods

Regular narrowing doesn't propagate into callbacks, but type guards do — this is where they unlock real power:

```ts playground
interface AdminUser  { role: 'admin';  permissions: string[] }
interface RegularUser { role: 'user';   email: string }
type User = AdminUser | RegularUser

function isAdmin(user: User): user is AdminUser {
  return user.role === 'admin'
}

const users: User[] = [
  { role: 'admin', permissions: ['delete', 'edit'] },
  { role: 'user', email: 'alice@example.com' },
  { role: 'admin', permissions: ['edit'] },
]

// filter + type guard → typed as AdminUser[] not User[]
const admins = users.filter(isAdmin)
console.log('Admins:', admins.map(a => a.permissions).join(' | '))
```

Without the type guard, `filter` returns `User[]` even after filtering. With it, `admins` is correctly typed as `AdminUser[]`.

## Assertion functions: `asserts x is T`

An assertion function is like a type guard, but it *throws* instead of returning false. If it returns (without throwing), TypeScript narrows for the rest of the function scope — not just inside an `if` block:

```ts playground
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new TypeError(`Expected string, got ${typeof value}`)
  }
}

function processInput(input: unknown): string {
  assertIsString(input)
  // After the assertion, input is narrowed to string for the rest of the function:
  return input.toUpperCase()  // ✅ no error
}

console.log(processInput('hello'))
// processInput(42)  // throws at runtime
```

## The `asserts x` form for invariants

Without `is T`, `asserts x` just says "if this returns, x is truthy" — useful for Node-style invariant helpers:

```ts playground
function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Assertion failed: ${message}`)
}

function divide(a: number, b: number): number {
  assert(b !== 0, 'divisor must not be zero')
  return a / b   // TypeScript knows b !== 0 is truthy here
}

console.log(divide(10, 2))
// divide(10, 0)  // throws "Assertion failed: divisor must not be zero"
```

## Where you'll see this in real apps

- **Zod, Yup, Valibot** — schema libraries generate type guards behind the scenes. `z.object({...}).safeParse(data)` returns a discriminated union whose `success: true` branch gives you the typed data — the guard logic is in the library.
- **Express/Hono middleware** — middleware that validates `req.body` uses assertion functions to narrow `unknown` to your DTO type; code after the middleware call gets the narrowed type.
- **React context consumers** — `const ctx = useContext(MyCtx)` can return `undefined`; an assertion guard `assertDefined(ctx)` narrows it before use.
- **Testing utilities** — Jest's `expect(value).toBeDefined()` is conceptually an assertion; some test helper libraries ship `assertIs<T>` helpers that narrow types in test assertions.
- **Domain invariants** — assertion functions are the modern replacement for the `if (!x) throw` + manual cast pattern. `assertIsOrder(data)` is clearer and type-safe.

## Recap

- A type guard (`param is T` return type) teaches TypeScript what a boolean-returning check means for the type.
- Write guards honestly — TypeScript cannot verify the claim, so an incorrect guard silently breaks type safety.
- Type guards work in callbacks and array methods like `filter` where regular narrowing doesn't reach.
- An assertion function (`asserts param is T`) throws on failure; if it returns, the type is narrowed for the rest of the current scope.
- `asserts condition` without `is T` models a boolean invariant — useful for general assert helpers.
