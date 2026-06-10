# Type-Level Performance

TypeScript's type checker is a program that runs on your files. Like any program, it can be slow — and slow types show up as a sluggish IDE, 10-second hover delays, and CI typecheck jobs that time out. This lesson is about diagnosing and fixing the common causes.

## Why the IDE gets slow

The type checker is doing real computation. When you hover a variable, TypeScript must evaluate the type — including all the conditional types, mapped types, and generics involved. If that computation is expensive, you wait.

The most common culprits are:

1. Giant unions (template literal cross products)
2. Deep recursive types
3. Intersection types that force structural comparison
4. Unmemoised type computations

## The template literal cross-product trap

Template literal types distribute over unions. When you cross two large unions, the result can be enormous:

```ts playground
// A small cross product — 3 × 3 = 9 members. Fine.
type Size = 'sm' | 'md' | 'lg'
type Color = 'red' | 'blue' | 'green'
type Token = `${Size}-${Color}`
// 'sm-red' | 'sm-blue' | ... 9 members

// Hover Token to see all 9 members in the tooltip.
console.log('9 members — fast')
```

Now imagine crossing two unions with 10 members each: 100 members. Twenty members each: 400. This is exponential. The TypeScript team has documented cases where cross products of CSS property values produce unions with **tens of thousands of members** and cause IDE hangs.

```ts
// DANGER — do not uncomment in a real project:
// type CssProperty = 'margin' | 'padding' | 'border' | /* ... 20 more */ 'z-index'
// type CssUnit = 'px' | 'em' | 'rem' | /* ... 10 more */ '%'
// type CssValue = `${number}${CssUnit}`  // already huge
// type StyleRule = `${CssProperty}: ${CssValue}` // catastrophic
```

**Fix**: don't cross large unions with template literals. Use `string` for the open-ended parts and validate at the edge (with Zod or a type guard).

## Deep recursion

Recursive types are powerful but expensive. Each level of recursion is a new type computation. TypeScript has a built-in recursion depth limit (~100 levels) to prevent infinite loops, but you can hit performance problems well before that:

```ts playground
// A DeepReadonly that recurses into every nested object.
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K]
}

// Shallow object — fast:
type Config = DeepReadonly<{ host: string; port: number; ssl: boolean }>

// Deeply nested — slower:
type DeepConfig = DeepReadonly<{
  db: { host: string; port: number; pool: { min: number; max: number } }
  cache: { ttl: number; strategy: { eviction: { policy: string } } }
}>

declare const cfg: DeepConfig
console.log(typeof cfg)
```

For production utilities, keep recursion shallow or bound it. If you need deep recursion, add a `Depth` counter parameter to exit early.

## Interface vs intersection performance

`interface` is faster than `type` intersections for the same shape. TypeScript caches interface types by identity — once evaluated, they're stored and reused. Intersections (`A & B`) must be re-evaluated every time they appear because the merged shape isn't cached.

```ts playground
// This is cached — evaluated once:
interface UserWithPosts {
  id: string
  name: string
  posts: { id: string; title: string }[]
}

// This is NOT cached — re-evaluated at every use site:
type User = { id: string; name: string }
type UserWithPostsIntersection = User & { posts: { id: string; title: string }[] }

// In a small file, the difference is invisible.
// In a large codebase with hundreds of uses, interface wins.
declare const a: UserWithPosts
declare const b: UserWithPostsIntersection
console.log(typeof a, typeof b)
```

Prefer `interface` for types that will be used many times across a large codebase. Use `type` for utility types, mapped types, and things that genuinely need `=`.

## Cache via named helper types

If a complex conditional type is evaluated in multiple places, extract it into a named type:

```ts playground
// SLOW: evaluated fresh at every use site
type Slow<T> = T extends string ? 'string' : T extends number ? 'number' : 'other'

function processA<T>(x: Slow<T>) {}
function processB<T>(y: Slow<T>) {}
function processC<T>(z: Slow<T>) {}

// FAST: evaluated once, then referenced
type TypeKind<T> = T extends string ? 'string' : T extends number ? 'number' : 'other'
type SlowCached<T> = TypeKind<T>

// In a real codebase, caching expensive conditional types in a single
// named helper can shave seconds off typecheck time.

declare const k: TypeKind<42>
console.log('type cached:', k)
```

## Avoiding distributive blowups

Distributive conditional types iterate over every member of a union. When the union is large and the condition is complex, this multiplies:

```ts playground
// Fine with a small union:
type IsString<T> = T extends string ? true : false
type Results = IsString<string | number | boolean>
// true | false | false → true | false → boolean

// Dangerous with a large union + complex condition:
// type HeavyCheck<T> = T extends SomeComplexType ? ExpensiveA<T> : ExpensiveB<T>
// type R = HeavyCheck<A | B | C | D | E | F | G | H | I | J>
// → 10 separate conditional evaluations, each running ExpensiveA or ExpensiveB

// Fix: wrap in brackets to prevent distribution:
type NonDistributiveIsString<T> = [T] extends [string] ? true : false
type R2 = NonDistributiveIsString<string | number>
// [string | number] extends [string] → false (the whole union, not each member)

console.log('distributive vs non-distributive')
```

## `tsc --diagnostics` and tracing

TypeScript ships profiling tools:

```sh
# Print basic timing stats:
tsc --diagnostics

# Generate a trace for Chrome's tracing viewer:
tsc --generateTrace ./trace

# Then open chrome://tracing and load ./trace/trace.json
```

The trace shows which types took the most time to evaluate. This is the ground truth for diagnosing a slow project.

## `isolatedDeclarations`

A newer flag (`isolatedDeclarations`, TS 5.5+) requires that every exported declaration's type can be inferred **without** looking at other files. This makes it possible to emit declaration files in parallel (like Go's build system). It's strict but the reward is parallelisable type-check in CI:

```ts
// With isolatedDeclarations: true, this is an error:
// export function greet(name: string) { return `Hello ${name}` }
// ↑ return type must be explicit

// This is fine:
// export function greet(name: string): string { return `Hello ${name}` }
```

## Where you'll see this in real apps

- **Design token libraries** — libraries that type every design token as a string union run into template literal cross-products; `@radix-ui/colors` and similar are carefully scoped to avoid this.
- **ORM query builders** — Prisma and Drizzle spend significant effort on type performance; Drizzle's "query builder types" were completely rewritten in v0.30 for speed.
- **tRPC** — large routers with many procedures can slow TypeScript; the tRPC team tracks type performance as a first-class metric.
- **Large Next.js apps** — projects with hundreds of pages and deeply nested component trees are where interface-vs-intersection differences become noticeable.
- **monorepo CI gates** — `tsc --generateTrace` is used routinely in large monorepos to identify which package's types cause the most overhead.

## Recap

- Template literal cross-products of large unions grow exponentially — keep unions small or use `string` for open-ended parts.
- Deep recursive types are expensive; bound recursion depth or keep it shallow.
- `interface` is faster than `type` intersections for high-frequency types — TypeScript caches interface shapes by identity.
- Extract expensive conditional types into named helpers so they're computed once.
- Use `tsc --diagnostics` and `--generateTrace` to measure before optimising.
- `isolatedDeclarations` (TS 5.5+) enforces explicit return types and enables parallel declaration emit.
