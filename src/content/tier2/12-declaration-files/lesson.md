# Declaration Files (.d.ts)

In JavaScript, a library ships compiled code with no type information. TypeScript needs to know the shape of that code — what functions exist, what they take, what they return. **Declaration files** (`.d.ts`) provide exactly that: pure type information with zero runtime code. When you install `@types/lodash`, you're installing a `.d.ts` file for lodash.

## What a .d.ts file is

A `.d.ts` file contains only type declarations. It has no executable code — every statement uses the `declare` keyword, signaling "this exists somewhere else":

```ts playground
// This is what a .d.ts looks like conceptually.
// In the playground we can write it inline — just understand that
// in a real project this lives in a separate .d.ts file.

declare const VERSION: string           // a global constant
declare function greet(name: string): string  // a function
declare class EventBus {               // a class
  on(event: string, handler: () => void): void
  emit(event: string): void
}

// Using the declared shapes:
const msg = greet('Alice')    // TypeScript trusts the declaration
console.log(msg)
```

The `declare` keyword means "trust me, this exists at runtime — just type-check my usage of it."

## DefinitelyTyped and @types

When a popular npm package ships without TypeScript types, the community maintains type declarations in the [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) repository. You install them as `@types/<packageName>`:

```ts playground
// After: npm install --save-dev @types/lodash
// TypeScript finds the .d.ts automatically:

// import _ from 'lodash'
// const result = _.chunk([1, 2, 3, 4], 2)
// result is typed as number[][]

// Today many libraries ship their own types (axios, zod, react-query).
// @types/* is for libraries that don't include types in their npm package.

// Check if a package has built-in types:
// look for "types" or "typings" in the package's package.json.

console.log('@types packages provide types for untyped libraries')
```

TypeScript automatically discovers `@types/*` packages under `node_modules/@types/` — no tsconfig change needed (unless you use `types` or `typeRoots` to restrict it).

## Writing a minimal .d.ts for an untyped library

Sometimes no `@types/*` package exists. You write your own `.d.ts` to get just enough type coverage:

```ts playground
// Imagine a file: src/types/untyped-lib.d.ts
// that describes a hypothetical npm package 'magic-format':

// declare module 'magic-format' {
//   export function format(template: string, values: Record<string, string>): string
//   export function parse(input: string): { key: string; value: string }[]
//   export const VERSION: string
// }

// Then in your source:
// import { format, VERSION } from 'magic-format'
// format is typed, VERSION is typed — even though the library has no .d.ts

// For the playground, let's simulate with declare module inline:
declare module 'demo-lib' {
  export function shout(text: string): string
}

// In a real file you'd import { shout } from 'demo-lib'
// Here we just show the structure:
console.log('declare module gives types to untyped npm packages')
```

The `declare module 'package-name' { ... }` pattern is called an **ambient module declaration** — it tells TypeScript about a module it would otherwise not know about.

## Ambient globals with declare global

Some scripts add properties to the global scope (`window.myAppVersion`, `process.env.MY_VAR`). `declare global` extends the global type:

```ts playground
// In a .d.ts file or at the top of a module file:
// declare global {
//   interface Window {
//     myAppVersion: string
//     analytics: { track(event: string): void }
//   }
// }

// After that declaration:
// window.myAppVersion         // typed as string
// window.analytics.track('pageview')  // typed

// This is a teaser for tier 4's module augmentation lesson,
// which covers declaration merging in depth.

// For the playground, let's use a simpler ambient global:
declare const __DEV__: boolean   // injected by Vite/webpack at build time

// Now TypeScript knows about __DEV__:
if (__DEV__) {
  console.log('Running in development mode')
} else {
  console.log('Running in production mode')
}
```

## How this app ships ambient helpers to its playground

This ts-academy app is a real example of ambient declarations. The playground exercises use `Expect<Equal<X, Y>>` and `NotEqual<X, Y>` helper types — but there's no import statement in any exercise's `testCode`. They work because the app ships an ambient declaration file that puts those helpers in scope globally for all playground snippets.

That declaration looks roughly like:

```ts
// vite-env.d.ts or a custom ambient file:
type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

type Expect<T extends true> = T
type NotEqual<X, Y> = Equal<X, Y> extends true ? never : true
```

By shipping it as a `declare global` block in a `.d.ts` file included in the tsconfig, every file in the project can use `Expect` without an import. This is exactly how `@types/jest` makes `describe`, `it`, and `expect` available globally in test files.

## Where you'll see this in real apps

- **`@types/node`, `@types/react`** — the most-installed npm packages of all time are type packages; nearly every project depends on them.
- **Legacy internal libraries** — companies with old JS utility packages add a thin `.d.ts` alongside them rather than rewriting in TypeScript.
- **Vite's `vite-env.d.ts`** — the file Vite generates in every project is a `.d.ts` that adds ambient types for `import.meta.env`, SVG imports, and other Vite-specific globals.
- **`process.env` typing** — declaring the exact shape of `process.env` in a `.d.ts` lets you access environment variables with proper types and catch missing vars.
- **Webpack-injected constants** — `__DEV__`, `__VERSION__`, `APP_NAME` injected via `DefinePlugin` need ambient `declare const` declarations or TypeScript errors on them.

## Recap

- `.d.ts` files contain only type information using `declare`; zero runtime code.
- `@types/<package>` packages provide declarations for untyped npm libraries.
- `declare module 'pkg' { ... }` adds types for a module TypeScript doesn't know about.
- `declare global { ... }` extends the global scope — powers `@types/jest` global helpers and Vite's `import.meta.env`.
- This app uses ambient declarations to inject `Expect`, `Equal`, and `NotEqual` into every playground snippet — a real-world example of the pattern.
- Tier 4 covers declaration merging and module augmentation in depth.
