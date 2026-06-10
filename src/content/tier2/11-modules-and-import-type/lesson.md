# Modules & import type

JavaScript has had ES modules since ES2015. TypeScript builds on top of them and adds one crucial improvement: the ability to import and export **types separately from values**. This matters for tree-shaking, circular dependency resolution, and tools that process TypeScript files without running the compiler.

## ES modules in TypeScript

The basics are the same as JavaScript. TypeScript adds type annotations to what you export:

```ts playground
// In a real project these would be separate files.
// Here we simulate the pattern inline.

// Simulating named exports
const PI = 3.14159
function circleArea(r: number): number { return PI * r * r }
type Shape = 'circle' | 'square'

// Simulating named imports (same file for playground)
const area = circleArea(5)
const shape: Shape = 'circle'

console.log(`${shape} area: ${area.toFixed(2)}`)
```

TypeScript resolves types alongside values — it knows `circleArea` is a function, `PI` is a number, and `Shape` is a type alias. All from the same import.

## import type and export type

`import type` tells TypeScript (and your bundler/transpiler) that you're importing **only a type** — not a value. The import is guaranteed to be erased entirely from the compiled JavaScript output.

```ts playground
// Without import type — the compiler must check whether MyThing is a type or value
// import { MyThing } from './module'

// With import type — guaranteed erasure, no runtime import
// import type { MyThing } from './module'

// You can mix in one statement:
// import { someFunction, type SomeType } from './module'

// Inline example: imagine these types came from another file
type UserId = number
type UserRecord = { id: UserId; name: string }

// This is purely a type-only usage — import type is appropriate here
function formatUser(user: UserRecord): string {
  return `User #${user.id}: ${user.name}`
}

const user: UserRecord = { id: 42, name: 'Alice' }
console.log(formatUser(user))
```

Why does this matter?
1. **Bundle size** — bundlers like Vite and esbuild can eliminate type-only imports without running tsc.
2. **Circular imports** — two modules that reference each other's types but not their values can safely use `import type` to break the cycle.
3. **isolatedModules / verbatimModuleSyntax** — build tools (esbuild, SWC, Babel) compile each file individually without seeing the full program. If you import a type and don't mark it `import type`, these tools can't know it's safe to erase — they'll error or emit a broken import. The `verbatimModuleSyntax` tsconfig flag enforces correct usage.

## Default vs named exports and esModuleInterop

ES modules have named exports and one default export per file. CommonJS modules (most older npm packages) use `module.exports = ...`. TypeScript's `esModuleInterop` tsconfig flag lets you import CommonJS defaults as if they were ES module defaults:

```ts playground
// With esModuleInterop: true (the default in most setups):
// import fs from 'fs'           // works — treats module.exports as default
// import { readFile } from 'fs' // also works for named exports

// Without esModuleInterop (strict CJS):
// import * as fs from 'fs'      // required

// Example with a hypothetical default export
type Config = { timeout: number; retries: number }

function createDefaultConfig(): Config {
  return { timeout: 5000, retries: 3 }
}

// This would be: export default createDefaultConfig
// And imported as: import createDefaultConfig from './config'

const config = createDefaultConfig()
console.log(config)
```

The recommendation: always prefer **named exports** over default exports. Named exports are more refactor-friendly (renaming in one place updates everywhere via IDE) and play better with tree-shaking.

## Module resolution: bundler vs nodenext

The `moduleResolution` tsconfig field tells TypeScript how to find modules on disk. Two modern options matter:

- **`bundler`** — for Vite, esbuild, Webpack: mirrors what bundlers do. No mandatory file extensions, supports `exports` in package.json. Use this for frontend apps.
- **`nodenext`** — for Node.js ESM: requires explicit `.js` extensions even when writing `.ts` (because Node resolves the compiled output). Use this for Node.js ESM libraries and CLIs.

```ts playground
// In a Vite project (moduleResolution: "bundler"):
// import { helper } from './utils'         ✅ no extension needed

// In a Node.js ESM project (moduleResolution: "nodenext"):
// import { helper } from './utils.js'      ✅ .js extension required
//                                             (TypeScript finds utils.ts)

// This is why you see '.js' extensions in TypeScript source files —
// it's not a mistake, it's required for Node.js ESM resolution.

console.log('module resolution affects extension requirements')
```

## Where you'll see this in real apps

- **`import type` everywhere in React component files** — props interfaces, hook return types, and event types are all type-only imports; `import type` makes bundle analysis cleaner.
- **isolatedModules in Create React App, Vite, and Next.js** — these tools enable `verbatimModuleSyntax` or `isolatedModules: true`, which *requires* `import type` for type-only imports or the build fails.
- **Circular dependency fixes** — in large monorepos, `import type` breaks cycles between modules that share type definitions but not runtime code.
- **Library authors** — `.d.ts` entry points use `export type` to expose types without shipping runtime code; tree-shaking works perfectly.
- **tRPC router files** — router type is exported with `export type { AppRouter }` so the client can import the type without bundling the full server module.

## Recap

- ES module syntax is the same as JavaScript; TypeScript adds type annotations to imports/exports.
- `import type` / `export type` guarantee the import is erased — no runtime artifact.
- Use `import type` when you only need a type; `import { Foo, type Bar }` when you need both value and type from the same module.
- `isolatedModules` / `verbatimModuleSyntax` enforce correct usage and fail the build if you import a type without `import type`.
- Prefer named exports over default exports for better refactoring and tree-shaking.
- `moduleResolution: "bundler"` for frontend; `"nodenext"` for Node.js ESM.
