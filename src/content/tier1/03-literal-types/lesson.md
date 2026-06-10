# Literal Types

In JavaScript, you think of `"GET"` as *a string*. TypeScript can think of it as **the string `"GET"` and nothing else**. A *literal type* is a type with exactly one value.

```ts
type Yes = 'yes'        // only the string 'yes'
type One = 1            // only the number 1
type On = true          // only the boolean true
```

On their own, single literals are rarely useful. Their power comes from **unions of literals** — a type that says "one of these exact values":

```ts playground
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

function request(url: string, method: HttpMethod) {
  console.log(`${method} ${url}`)
}

request('/api/users', 'GET')      // ✅
request('/api/users', 'FETCH')    // ❌ hover the error — 'FETCH' is not assignable

// Fix the line above to a real method, then hit Run.
```

This is TypeScript's replacement for the classic JS bug where you typo a "magic string" and nothing fails until runtime — the typo now fails *while you type*, with autocomplete suggesting the valid options.

## Widening: why `let` ruins your literals

When you assign a literal to a `let`, TypeScript *widens* the type — it assumes you'll reassign it later:

```ts playground
let method1 = 'GET'        // type: string        (widened — let can change)
const method2 = 'GET'      // type: 'GET'         (const can't change)

// Hover both variables above to see the difference.

type HttpMethod = 'GET' | 'POST'
declare function send(m: HttpMethod): void

send(method2)   // ✅ 'GET' is assignable to 'GET' | 'POST'
// send(method1)   // ❌ uncomment: string is NOT assignable — too wide!

console.log('hover method1 and method2 to compare their types')
```

When a widened `let` needs to stay narrow, annotate it (`let m: HttpMethod = 'GET'`) or use `as const` — covered in the assertions lesson.

## Literal types in object properties

Object properties widen too. This bites hardest with config objects:

```ts playground
const config = {
  method: 'POST',         // widened to string
  retries: 3,             // widened to number
}

const configNarrow = {
  method: 'POST',
  retries: 3,
} as const                // every property stays literal + readonly

// Hover config.method vs configNarrow.method.
console.log(config.method, configNarrow.method)
```

## Numbers and booleans too

```ts
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6
type Vote = true | false        // same as boolean
type ZoomLevel = 0.5 | 1 | 1.5 | 2
```

## Where you'll see this in real apps

- **HTTP methods** — `'GET' | 'POST' | ...` in every fetch wrapper and API client (axios, ky and fetch wrappers all type method this way).
- **Status fields** — `status: 'pending' | 'success' | 'error'` is the backbone of API state handling in React apps; the discriminated-unions lesson builds on exactly this.
- **Component props** — design systems type variants as literals: `size: 'sm' | 'md' | 'lg'`, `variant: 'primary' | 'ghost'`. Autocomplete in the editor *is* the component documentation.
- **Icon / route names** — a union of valid icon names means a typo'd `<Icon name="usre" />` fails in CI, not in production.
- **Redux / reducer actions** — `type: 'cart/addItem'` literals are what make action narrowing work.

> **Rule of thumb:** any time you'd reach for a "string constant" in JavaScript, reach for a literal union in TypeScript. If the set of valid values is known and small, encode it in the type.

## Recap

- A literal type has exactly one value: `'GET'`, `42`, `true`.
- Unions of literals model "one of these exact values" — safer than `string`/`number`.
- `let` widens literals to their base type; `const` keeps them narrow.
- Object properties widen unless you use `as const` or an explicit annotation.
