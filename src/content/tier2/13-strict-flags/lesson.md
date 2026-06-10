# Strict Flags Deep-Dive

In JavaScript, `null` and `undefined` crash programs billions of times per year — Tony Hoare called his invention of `null` a "billion-dollar mistake." TypeScript's `strict: true` tsconfig option bundles a set of checks that catch these mistakes at compile time. This lesson unpacks what each flag does and how to adopt them incrementally in an existing codebase.

## What strict: true enables

Setting `strict: true` is shorthand for enabling all of these at once:

- `strictNullChecks` — the big one
- `noImplicitAny`
- `strictFunctionTypes`
- `strictPropertyInitialization`
- `strictBindCallApply`
- `useUnknownInCatchVariables` (since TS 4.0)
- `noImplicitThis`

New TypeScript projects should always start with `strict: true`. The rest of this lesson explains why each flag matters.

## strictNullChecks — the big one

Without `strictNullChecks`, `null` and `undefined` are assignable to every type. That means TypeScript won't warn you that you're calling a method on something that might be `null` — you get runtime `Cannot read properties of null` instead.

With `strictNullChecks`, `null` and `undefined` are their own distinct types:

```ts playground
// With strictNullChecks: true (which this playground uses):
function getUser(id: number): { name: string } | null {
  return id === 1 ? { name: 'Alice' } : null
}

const user = getUser(2)

// user.name   // ❌ TypeScript error: user might be null
// To use it safely:
if (user !== null) {
  console.log(user.name)   // ✅ narrowed to { name: string }
}

// Optional chaining and nullish coalescing are the natural pair:
const name = user?.name ?? 'Guest'
console.log(name)
```

Optional chaining (`?.`) and nullish coalescing (`??`) were added to JavaScript *because* of null-safety awareness that TypeScript popularized. They are the runtime partners to `strictNullChecks`.

## noImplicitAny

Without this flag, TypeScript silently infers `any` when it can't figure out a type. With `noImplicitAny`, that becomes an error:

```ts playground
// With noImplicitAny, this would be an error:
// function process(data) { ... }  // ❌ 'data' implicitly has 'any' type

// Fix: add an annotation
function process(data: string[]): string {
  return data.join(', ')
}

// Parameters in callbacks inferred from context are fine:
const nums = [1, 2, 3]
const doubled = nums.map(n => n * 2)   // ✅ n is inferred as number from context

console.log(process(['a', 'b', 'c']))
console.log(doubled)
```

`noImplicitAny` is the flag that forces you to be explicit at API boundaries — which is exactly where type information matters most.

## strictFunctionTypes — a variance teaser

This flag enables covariant return types and contravariant parameter types for function type checking. The practical effect: you can't pass a function that expects a *specific* argument where a function expecting a *broader* argument is required.

```ts playground
type Logger = (msg: string | number) => void
type StringLogger = (msg: string) => void

// A StringLogger only handles strings — if called with a number it breaks.
// So StringLogger is NOT assignable to Logger (Logger might pass numbers).
declare const stringLogger: StringLogger

// const logger: Logger = stringLogger  // ❌ with strictFunctionTypes

// But a broader Logger IS assignable to StringLogger:
declare const logger: Logger
const narrow: StringLogger = logger   // ✅ logger handles everything StringLogger handles

console.log('strictFunctionTypes enforces safe function substitution')
```

This is a teaser for tier 3's exhaustiveness and variance lesson, which covers covariance and contravariance in depth.

## strictPropertyInitialization

Class fields must be initialized in the constructor (or with a definite assignment assertion `!`):

```ts playground
class Service {
  // Without strict: TypeScript wouldn't warn that db might be undefined at runtime
  private db: string   // ❌ property 'db' has no initializer and is not assigned in constructor

  constructor(connectionString: string) {
    // If you forget to assign db here, runtime calls to this.db crash
    this.db = connectionString   // fix: assign in constructor
  }

  query(): string {
    return `querying ${this.db}`
  }
}

// Alternatively, mark as definitely initialized (use sparingly!):
class LazyService {
  private db!: string   // ! = "I guarantee this is assigned before use"

  init(connectionString: string): void {
    this.db = connectionString
  }
}

const svc = new Service('postgres://localhost/mydb')
console.log(svc.query())
```

## useUnknownInCatchVariables

Before TypeScript 4.0, catch clause variables were typed as `any`. Now with this flag they're `unknown`, forcing you to narrow before using them:

```ts playground
function riskyOperation(): void {
  throw new Error('something went wrong')
}

try {
  riskyOperation()
} catch (err) {
  // err is 'unknown' with useUnknownInCatchVariables
  // err.message   // ❌ can't access .message on unknown

  // Narrow first:
  if (err instanceof Error) {
    console.log('Error:', err.message)     // ✅ now Error
  } else {
    console.log('Unknown error:', String(err))
  }
}
```

This flag is covered in depth in the error-handling lesson — it is the foundation of typed error handling in TypeScript.

## Migration strategy: the flag-by-flag ratchet

If you're adding TypeScript to an existing JavaScript codebase, enabling `strict: true` all at once produces thousands of errors. The practical approach:

```ts playground
// In your tsconfig.json, start without strict and enable flags one at a time:
// {
//   "compilerOptions": {
//     "noImplicitAny": true,           // Week 1: fix implicit anys
//     "strictNullChecks": true,        // Week 2: fix null/undefined
//     "strictPropertyInitialization": true,  // Week 3: fix class fields
//     // ... add more over time
//   }
// }

// The ratchet: never REMOVE a flag once added.
// Each flag is a one-way gate — you only go stricter.

// Another tactic: per-file suppression during migration
// (less recommended but practical for huge codebases):
// // @ts-nocheck  at the top of a file to opt that file out temporarily

console.log('migration: add one strict flag per sprint, never remove')
```

Tools like `ts-migrate` (from Airbnb) can auto-insert `// @ts-expect-error` on all existing violations, letting you enable a flag immediately while tracking debt.

## Where you'll see this in real apps

- **Create React App, Next.js, Vite scaffolds** — all ship with `strict: true` by default; starting a new project without it is the exception, not the rule.
- **`strictNullChecks` + optional chaining** — the combination that makes TypeScript feel "safe" to JS developers; `?.` and `??` replace dozens of `if (x !== null && x !== undefined)` guards.
- **CI gates** — teams add a `tsc --noEmit` step to CI; stricter flags are enabled there before they're merged to main, catching regressions.
- **Library authors** — publishing with `strict: true` is table stakes; consumers expect proper null types and no implicit `any` in `.d.ts` output.
- **`noUncheckedIndexedAccess`** — not part of `strict` but commonly enabled alongside it; makes array indexing return `T | undefined` instead of `T`.

## Recap

- `strict: true` bundles six+ flags; `strictNullChecks` is the most impactful by far.
- `strictNullChecks` makes `null`/`undefined` distinct types and forces narrowing before use.
- `noImplicitAny` prevents silent `any` inference — forces explicit annotations at API boundaries.
- `strictFunctionTypes` enforces function parameter contravariance (teaser for tier 3 variance).
- `strictPropertyInitialization` requires class fields to be initialized in the constructor.
- `useUnknownInCatchVariables` types catch variables as `unknown` — the basis of typed error handling.
- Migration: enable one flag at a time, never remove one — the ratchet pattern.
