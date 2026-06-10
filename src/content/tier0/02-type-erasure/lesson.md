# Types Disappear at Runtime

You write `const age: number = 25` in TypeScript and the compiler accepts it. But when that code runs in a browser or Node.js, it executes as `const age = 25` — the `: number` annotation is completely gone. TypeScript types exist **only at compile time**. The moment the compiler finishes, they vanish. This is called *type erasure*.

## What gets erased

Almost everything you write in `.ts` that isn't valid JavaScript is erased:

```ts
// TypeScript source
interface User {
  id: number
  name: string
}

function greet(user: User): string {
  return `Hello, ${user.name}`
}
```

```ts
// What runs in the browser / Node.js (compiled output)
function greet(user) {
  return `Hello, ${user.name}`
}
```

The `interface` disappears entirely. The parameter annotation `: User` disappears. The return annotation `: string` disappears. What's left is identical to what a JavaScript developer would have written.

## No runtime cost, but no runtime protection

Type erasure has two consequences that often surprise newcomers:

**Zero runtime cost.** Annotating every variable and every function parameter adds nothing to the bundle size or execution time. TypeScript is purely a development-time tool.

**Zero runtime protection.** Because the types are gone, they cannot catch bad data at runtime. If a network response arrives with the wrong shape, TypeScript has no idea — it already finished its job when the compiler ran.

```ts playground
// TypeScript trusts your annotation — it cannot verify the actual data at runtime.
interface UserProfile {
  id: number
  name: string
  role: 'admin' | 'viewer'
}

// Pretend this came from an API or JSON.parse:
const raw: unknown = JSON.parse('{"id": 1, "name": "Alice", "role": "hacker"}')

// This cast silences TypeScript — but at runtime, role is 'hacker', not a valid value.
const profile = raw as UserProfile

console.log(profile.role)   // logs 'hacker' — no error at runtime!
// The type said 'admin' | 'viewer' but the data disagrees.
```

TypeScript believed you when you said `raw as UserProfile`. It had no choice — at compile time, `raw` is an opaque `unknown`. At runtime, the types are gone so nothing can check them.

## The boundary mindset

The solution is to think about where **untrusted data enters** your program. These are the boundaries:

- `JSON.parse(...)` — parses a string; the result type is always `any` (or `unknown` with a cast), never verified.
- `fetch(...)` responses — the HTTP response body could be anything.
- `localStorage.getItem(...)` — returns a `string | null`; the string content is unverified.
- Environment variables — `process.env.PORT` is always a string; you don't know if it's a valid number.
- User form inputs — the browser gives you strings; you decide what they mean.

At every boundary, **validate the data yourself** before you let TypeScript narrow it to a specific type. In tier 4 you'll learn how Zod makes this effortless — you define a schema once, and Zod both validates at runtime and informs TypeScript of the type if validation passes.

```ts playground
// A manual boundary guard (the pattern Zod automates).
interface Config {
  host: string
  port: number
}

function parseConfig(raw: unknown): Config {
  if (
    typeof raw !== 'object' ||
    raw === null ||
    !('host' in raw) ||
    !('port' in raw) ||
    typeof (raw as { host: unknown }).host !== 'string' ||
    typeof (raw as { port: unknown }).port !== 'number'
  ) {
    throw new Error('Invalid config shape')
  }
  return raw as Config  // safe: we just checked every field
}

const good = parseConfig({ host: 'localhost', port: 3000 })
console.log(good.host, good.port)

try {
  parseConfig({ host: 'localhost' })  // missing port
} catch (e) {
  console.log('Caught:', (e as Error).message)
}
```

## The rare exceptions: what does NOT get erased

Most TypeScript syntax is erased. Two common things are not:

**Enums.** A `const enum` is erased (inlined), but a regular `enum` compiles to a JavaScript object that exists at runtime:

```ts
enum Direction { Up, Down, Left, Right }
// becomes:
// var Direction = { Up: 0, Down: 1, Left: 2, Right: 3, 0: 'Up', ... }
```

**Decorators.** Experimental decorator syntax (used in Angular, NestJS, class-validator) emits metadata and wrapper calls into the compiled JavaScript. They are not erased — which is why decorators require extra tsconfig flags.

For tier 0, the key takeaway is this: **nearly everything is erased**. Treat TypeScript as a spell-checker, not a runtime policeman.

## Where you'll see this in real apps

- **`JSON.parse` always returns `any`** — every project that fetches data from an API must either validate the response or accept the risk of trusting an unverified cast.
- **Zod, Valibot, Yup** (tier 4) — these libraries exist precisely because types are erased; they run your type assertions at runtime and throw if the data doesn't match.
- **Environment variable parsing** — tools like `t3-env` parse and validate `process.env` at startup, catching missing or malformed values before any request is handled.
- **tRPC input validation** — tRPC runs a Zod schema on every procedure input on the server side; the TypeScript inference flows back to the client, but the runtime check is still required.
- **Testing with `unknown`** — well-typed test fixtures cast from `unknown` through a validator rather than casting directly to the target type, catching mismatches in test data.
- **Error boundaries** — `catch (e)` gives you `unknown` (under `useUnknownInCatchVariables`); the type is gone, so you must check `e instanceof Error` before accessing `.message`.

## Recap

- TypeScript types are erased before the code runs — browsers and Node.js see plain JavaScript.
- No runtime cost (types add nothing to the bundle), but also no runtime protection.
- `JSON.parse`, `fetch` responses, and other external sources give you data that TypeScript cannot verify at runtime.
- Validate data at the edges of your program (network, storage, environment) before trusting TypeScript's type narrowing.
- Regular `enum` and decorators are rare exceptions that survive into the compiled output.
