# Primitives & Type Inference

In JavaScript you write `const name = "Alice"` and never think about the type. TypeScript does think about it — it looks at the value and concludes `name: string`. That automatic deduction is called **type inference**, and it works so well that most of your code needs no annotations at all.

This lesson covers the seven primitive types, when TypeScript infers correctly, and when you should step in and annotate yourself.

## The seven primitives

```ts
// The JS primitives, now with explicit types
const greeting: string  = 'hello'
const count:    number  = 42
const active:   boolean = true
const nothing:  null    = null
const missing:  undefined = undefined
const big:      bigint  = 9007199254740993n
const uid:      symbol  = Symbol('id')
```

You will use `string`, `number`, and `boolean` constantly. `null` and `undefined` come up in optional fields and API responses. `bigint` shows up with database IDs that exceed JavaScript's safe integer range. `symbol` is rare outside of library internals.

## How inference works

TypeScript reads the right-hand side and assigns the most specific type it can justify for that binding:

```ts playground
const lang = 'TypeScript'   // inferred: 'TypeScript'  (const can't change)
let   ver  = 5              // inferred: number          (let might change)

// Hover the variables above to confirm their types.
// lang gets the literal 'TypeScript'; ver gets the base type number.
console.log(lang, ver)
```

The rule is: `const` keeps the value narrow (literal type), `let` widens to the base primitive type because you might reassign it later.

## Annotation vs inference — the golden rule

TypeScript's inference is good enough that you rarely need to annotate local variables. The place you *do* annotate is **function boundaries** — parameters and return types. TypeScript cannot infer what callers will pass, so it needs you to declare that:

```ts playground
// No annotation needed on the local — TS infers the return type too.
function double(n: number) {
  const result = n * 2   // inferred: number
  return result           // return type inferred: number
}

// Function parameters MUST be annotated (TS doesn't guess).
// Hover result to confirm its type.
const result = double(21)
console.log(result)
```

Adding an explicit return type is optional but recommended for exported functions — it acts as a promise to callers and catches bugs inside the function body when the inferred return drifts:

```ts playground
// Explicit return type: the compiler enforces the contract.
function greet(name: string): string {
  return `Hello, ${name}!`
  // If you accidentally return a number here, TS catches it.
}

console.log(greet('Priya'))
```

## When to annotate local variables

Annotate a local when inference gets the wrong type — usually when you declare a variable before you know its value:

```ts playground
// Without annotation TypeScript would infer number[] -- 
// then disallow pushing strings later.
const buffer: (string | number)[] = []
buffer.push('start')
buffer.push(1)
buffer.push(2)

// Also annotate when you WANT the base type, not the literal.
let status: string = 'idle'   // you'll reassign to 'loading', 'done', etc.
status = 'loading'

console.log(buffer, status)
```

## Where you'll see this in real apps

- **Form values** — inputs always return `string`; you annotate the form state so TypeScript knows what fields exist and what types they hold.
- **API fields** — JSON responses have a shape; you declare an interface (covered next lesson) whose properties use these primitive types, and TypeScript verifies every field access.
- **Config objects** — environment variables arrive as `string`; you annotate a config object and use `Number(process.env.PORT)` to coerce to `number`.
- **React hooks** — `const [count, setCount] = useState(0)` infers `number`; if you need to start with `null` you annotate `useState<number | null>(null)`.
- **Database IDs** — ORMs like Prisma sometimes use `bigint` for auto-increment IDs on large tables; knowing the type lets you format them correctly for JSON (`.toString()`).

## Recap

- The seven primitives are `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, and `symbol`.
- TypeScript infers types from values; `const` produces literal types, `let` produces base types.
- Annotate function parameters — TypeScript cannot infer them.
- Annotate local variables only when inference gives you the wrong type.
- Explicit return types on exported functions document the contract and catch implementation bugs.
