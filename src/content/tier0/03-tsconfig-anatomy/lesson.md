# tsconfig.json Anatomy

Every TypeScript project has a `tsconfig.json` at its root. It tells the compiler where your source files are, what JavaScript to output, and how strict the checking should be. If you've ever wondered why a TypeScript error appears in one project but not another, the answer is almost always in `tsconfig.json`.

## A realistic starting point

Here's a well-tuned config for a Vite application — the kind you'd get from `npm create vite@latest` and then tighten:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,

    "noEmit": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "isolatedModules": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

The rest of this lesson walks through every key option and explains why it exists.

## target and module

`target` controls which JavaScript syntax features the compiler emits. `"ES2022"` means async/await, optional chaining, nullish coalescing and class fields are left as-is in the output — modern browsers understand them all. Setting `"ES5"` would cause TypeScript to downcompile arrow functions and classes into older equivalents.

`module` controls the module format of the output. `"ESNext"` keeps `import`/`export` as-is, which is what bundlers (Vite, Webpack, Rollup) want. `"CommonJS"` would convert them to `require()`/`module.exports` — correct for Node.js scripts that aren't bundled.

`moduleResolution` controls how TypeScript finds imported files. `"Bundler"` (added in TS 5.0) is the right choice when a bundler like Vite handles the final resolution. `"Node16"` or `"NodeNext"` is for Node.js projects that use native ESM.

## strict — the most important flag

`"strict": true` is a shorthand that enables a bundle of sub-flags:

- `strictNullChecks` — `null` and `undefined` are not assignable to every type; you must handle them explicitly.
- `strictFunctionTypes` — function parameter types are checked contravariantly.
- `strictPropertyInitialization` — class properties must be assigned in the constructor.
- `noImplicitAny` — bare parameters without a type are an error instead of silently becoming `any`.
- And several more.

`strict: true` is the single most impactful setting. A codebase with it enabled is dramatically safer than one without it. Here's the most common thing it catches:

```ts playground
// With strict (specifically strictNullChecks), this is a type error.
// Without strict, TypeScript would allow it silently.

function getUser(id: number): { name: string } | null {
  if (id === 1) return { name: 'Alice' }
  return null
}

const user = getUser(42)

// Hover the error on 'user.name' — strictNullChecks knows user might be null.
console.log(user.name)   // ← error: Object is possibly 'null'

// Fix: check for null first.
// if (user) console.log(user.name)
```

```ts playground
// noImplicitAny in action — strict mode forbids untyped parameters.

// With strict off, TypeScript would infer 'data' as 'any' silently.
// With strict on, this is an error: 'Parameter data implicitly has an any type.'
function process(data) {
  return data.toUpperCase()
}

// Fix: add a type annotation.
// function process(data: string) { ... }

console.log('hover the error on `data`')
```

## noEmit vs outDir

`"noEmit": true` tells TypeScript to type-check without producing any JavaScript output files. This is the right choice when a bundler (Vite, esbuild) is doing the actual compilation — TypeScript's only job is to report errors. Running `tsc --noEmit` is how CI gates type safety.

`"outDir": "dist"` is the alternative: TypeScript writes compiled `.js` files to the specified folder. Use this for Node.js CLIs or libraries where `tsc` is the actual build step.

## include and exclude

These control which files TypeScript considers part of the project:

```json
"include": ["src"],
"exclude": ["node_modules", "dist"]
```

Without `include`, TypeScript picks up every `.ts` file it can find from the project root — including test fixtures and generated files you didn't intend to check. `exclude` defaults to `node_modules` but you must add it explicitly alongside `include` if you override `include`.

## skipLibCheck

`"skipLibCheck": true` skips type-checking of `.d.ts` files in `node_modules`. This dramatically speeds up compilation and avoids errors caused by conflicting type definitions from third-party packages (a common pain point when two libraries disagree on the shape of a shared type). Nearly every modern project enables this.

## esModuleInterop and isolatedModules

`"esModuleInterop": true` allows you to write `import React from 'react'` instead of `import * as React from 'react'` for CommonJS modules. Most tutorials and docs use the default import form, so this flag keeps your code consistent with examples.

`"isolatedModules": true` requires every file to be a valid, standalone module. It flags patterns that break when files are transpiled individually (which is exactly what esbuild and SWC do — they don't look across files). If this flag catches something, your code also breaks with Vite.

## Strictness as a dial for migration

When migrating an existing JavaScript codebase, `strict: true` from day one may produce hundreds of errors. A pragmatic approach: enable individual sub-flags one at a time, or use `//@ts-check` in individual JS files. The compiler has many granular flags (see `noImplicitReturns`, `noUncheckedIndexedAccess`) you can layer in incrementally.

```ts playground
// Demonstrate noUncheckedIndexedAccess — a flag beyond strict.
// With this flag, array access and record lookup return T | undefined.

const items = ['apple', 'banana', 'cherry']

// Without noUncheckedIndexedAccess: first is 'string'
// With noUncheckedIndexedAccess:    first is 'string | undefined'
const first = items[0]

// The flag forces you to handle the case where the index is out of bounds.
console.log(first?.toUpperCase() ?? 'empty')
```

## Where you'll see this in real apps

- **`create-next-app` and `create-vite`** — both scaffold a `tsconfig.json` automatically; understanding the defaults helps you tighten them for production use.
- **Monorepos** — a root `tsconfig.base.json` sets shared options; each package extends it with `"extends": "../../tsconfig.base.json"` and overrides only what differs.
- **`tsc --noEmit` in CI** — GitHub Actions workflows commonly run `tsc --noEmit` as a job step separate from the bundler build, so a type error blocks the merge.
- **`paths` aliasing** — `"@/*": ["src/*"]` lets you write `import { Button } from '@/components/Button'` instead of `../../components/Button`; Vite's `resolve.alias` must match.
- **`lib`** — adding `"DOM"` makes browser APIs (like `document`, `fetch`) available; removing it prevents server-side code from accidentally using browser globals.
- **Project references** — large codebases split into sub-projects with `"references"` so `tsc --build` compiles only what changed (covered in the monorepo lesson in tier 4).

## Recap

- `target` and `module` control what JavaScript the compiler outputs; `moduleResolution` controls how imports are resolved.
- `"strict": true` enables a bundle of safety checks — `strictNullChecks` and `noImplicitAny` are the two most impactful.
- `noEmit` means TypeScript only checks, never writes files — the right choice when a bundler does the actual compilation.
- `include`/`exclude` scope which files are part of the project.
- `skipLibCheck`, `esModuleInterop`, and `isolatedModules` are pragmatic flags that almost every project enables.
