# Declaration Merging

In JavaScript, if you define two functions or objects with the same name, the second one wins — the first is silently overwritten. TypeScript has a different rule for **interfaces**: when you write two `interface` blocks with the same name, TypeScript **merges** them into one. This is the mechanism behind a huge swath of library ergonomics.

```ts playground
interface Config {
  timeout: number
}

interface Config {
  retries: number
}

// TypeScript sees ONE merged interface:
// { timeout: number; retries: number }

const cfg: Config = { timeout: 5000, retries: 3 }
console.log(cfg)
```

You'll see no error. The two declarations merge, and `Config` now has both properties. Try removing one of them from `cfg` — hover the red squiggle to see the merged type.

## Why merging exists

Declaration merging solves a real problem: **incremental definition across files**. A library can ship an interface with its core fields, and a plugin (or your own module) can add more fields without touching the original source. This is the "open/closed principle" applied to types.

## Merging a namespace into a function or class

The most powerful form of declaration merging is combining a **namespace** with a **function** or **class**. In JavaScript, functions are objects — you attach properties to them all the time (think `express.json`, `request.defaults`). TypeScript can model this:

```ts playground
// A function with attached properties — a very common JS pattern.
function createRouter() {
  return { routes: [] as string[] }
}

namespace createRouter {
  export const version = '2.0.0'
  export function fromConfig(cfg: { base: string }) {
    return cfg.base
  }
}

console.log(createRouter.version)           // '2.0.0'
console.log(createRouter.fromConfig({ base: '/api' }))
```

The function `createRouter` and the namespace `createRouter` merge: the namespace's exports become static properties on the function.

## Plugin systems: why libraries rely on merging

Consider a charting library that ships a core `ChartOptions` interface. Plugins (a zoom plugin, an animation plugin) each live in a separate npm package and can add their own options without the library author knowing about them:

```ts playground
// === charting-core.d.ts (in the library's package) ===
interface ChartOptions {
  width: number
  height: number
}

// === zoom-plugin/index.d.ts ===
interface ChartOptions {
  zoom?: { min: number; max: number }
}

// === animation-plugin/index.d.ts ===
interface ChartOptions {
  animate?: boolean
  duration?: number
}

// After all three files are loaded, TypeScript merges all three:
const opts: ChartOptions = {
  width: 800,
  height: 400,
  zoom: { min: 0.5, max: 4 },
  animate: true,
  duration: 300,
}
console.log(opts)
```

Each plugin independently augments the interface — no central registry needed. This is how `@types/express`, `@types/jest`, and most ecosystem `@types` packages work.

## Why `type` can't merge

`type` aliases are exactly that: aliases for a shape. There is no "accumulation" — a second `type Foo` in the same scope is a redeclaration error:

```ts
type Config = { timeout: number }
// @ts-expect-error — Duplicate identifier 'Config'
type Config = { retries: number }
```

The rule is simple: **`interface` merges, `type` redeclares (error)**. When you're designing a public API or a plugin-friendly type, reach for `interface`.

## Function overloads via merging

Merging also powers **function overloads** in declaration files. Each call-signature overload is a separate declaration that merges with the others:

```ts playground
// Two overloads of `pick` merge into one overloaded function.
function pick(obj: { a: number; b: string }, key: 'a'): number
function pick(obj: { a: number; b: string }, key: 'b'): string
function pick(obj: any, key: string): any {
  return obj[key]
}

const n = pick({ a: 1, b: 'hi' }, 'a')  // inferred: number
const s = pick({ a: 1, b: 'hi' }, 'b')  // inferred: string
console.log(n, s)
```

## Where you'll see this in real apps

- **Express `@types/express`** — `Request`, `Response`, and `Locals` interfaces are all designed to be merged; every authentication library (`passport`, `express-jwt`) adds fields to `Request` via interface merging.
- **Jest globals** — `jest.Matchers` is an interface; custom matchers (like `expect-more-jest`) merge new matcher methods in.
- **Chart.js plugins** — `ChartTypeRegistry` and `PluginOptionsByType` are open interfaces; plugins merge their options and data types in.
- **Vite / Rollup** — `UserConfig` is an interface so plugins can declare their own option keys.
- **Module augmentation** (next lesson) — the `declare module` pattern is declaration merging applied across files; this lesson is its foundation.

## Recap

- Two `interface` declarations with the same name in the same scope merge into one — all properties combine.
- A `namespace` merged with a function or class adds static properties to it, modelling the common JS pattern of function-objects.
- Plugin systems use merging to let separate packages extend a core interface without modifying it.
- `type` aliases cannot merge — a duplicate `type` is always a compile error.
- Function overloads in `.d.ts` files are also declaration merging under the hood.
