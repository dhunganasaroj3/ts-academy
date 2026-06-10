# Monorepo tsconfig Strategies

When your codebase grows into a monorepo — multiple packages in one repository — TypeScript's project structure needs to grow with it. A single `tsconfig.json` at the root stops working well: type-checking the entire codebase on every keystroke is slow, cross-package imports break without configuration, and build artifacts get mixed up.

TypeScript's answer is **project references** and **composite mode**, plus a convention of sharing base configs with `extends`.

## The `extends` pattern: a shared base config

Every package inherits from a root base config. The base contains settings all packages agree on:

```json
// tsconfig.base.json (at the repo root)
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "skipLibCheck": true,
    "esModuleInterop": true
  }
}
```

Each package extends the base and adds only what's specific to it:

```json
// packages/api/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"]
}
```

```json
// packages/web/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["ES2022", "DOM"]
  },
  "include": ["src"]
}
```

When you change the base (e.g., bump `target`), every package picks it up automatically.

## Project references and `composite`

Project references tell TypeScript "package A depends on package B." TypeScript then builds B first, caches the output, and only rebuilds what changed. This is how `tsc --build` achieves incremental compilation in a monorepo.

```json
// packages/api/tsconfig.json — with composite mode
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "composite": true,
    "declarationMap": true,
    "outDir": "./dist"
  },
  "include": ["src"]
}
```

`composite: true` enables three things:
1. TypeScript caches the project's type information in `.tsbuildinfo` files.
2. Other projects can reference this one.
3. TypeScript forces `declaration: true` (output `.d.ts` files).

Then the consuming package declares a reference:

```json
// packages/web/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "jsx": "react-jsx" },
  "include": ["src"],
  "references": [
    { "path": "../api" },
    { "path": "../shared-types" }
  ]
}
```

Now `tsc --build packages/web` knows to check (and potentially rebuild) `packages/api` first.

## Path aliases: tsconfig vs bundler

Path aliases let you write `import { User } from '@myapp/shared'` instead of `../../packages/shared/src/index`. They must be configured in **two places**:

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "paths": {
      "@myapp/shared": ["./packages/shared/src/index.ts"],
      "@myapp/ui": ["./packages/ui/src/index.ts"]
    }
  }
}
```

TypeScript uses `paths` for type-checking only. The bundler (Vite, webpack, esbuild) handles the runtime resolution — and it needs a matching alias config:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@myapp/shared': path.resolve(__dirname, 'packages/shared/src/index.ts'),
      '@myapp/ui': path.resolve(__dirname, 'packages/ui/src/index.ts'),
    },
  },
})
```

If the bundler alias doesn't match the TypeScript `paths` entry, the app crashes at runtime even though TypeScript is happy. Both must agree.

## The "internal package" pattern

For packages that will only ever be consumed within the monorepo (not published to npm), you can skip the build step entirely. Instead of importing compiled `.d.ts`, the consumer imports the TypeScript source directly:

```json
// packages/web/tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@myapp/shared": ["../shared/src/index.ts"]  // ← source, not dist
    }
  }
}
```

The bundler transpiles the shared source together with the app. No `tsc --build`, no `.d.ts`, no `outDir`. This is the pattern recommended by Turborepo for internal packages.

## Incremental builds

`composite` implies incremental. But you can also enable incremental for non-referenced projects:

```json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": "./.tsbuildinfo"
  }
}
```

`tsc` stores type-check state in `.tsbuildinfo`. On the next run it only rechecks files that changed. For large codebases this can cut type-check time from 30s to 3s.

## A playground: simulated cross-package types

In a real monorepo, `@myapp/shared` is a separate package. Here's how the types flow when both are TypeScript:

```ts playground
// Simulating what packages/shared/src/index.ts exports:
interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
}

// Simulating what packages/api/src/handlers.ts imports from shared:
type CreateUserInput = Pick<User, 'name' | 'email' | 'role'>

function createUser(input: CreateUserInput): User {
  return { id: crypto.randomUUID(), ...input }
}

// Simulating what packages/web uses:
const input: CreateUserInput = { name: 'Alice', email: 'alice@ex.com', role: 'user' }
const user = createUser(input)
console.log('User created:', user)
```

In the real monorepo, `User` lives in one package and is imported by both `api` and `web`. Project references ensure both see the same definition without duplication.

## Where you'll see this in real apps

- **Turborepo** — the most popular monorepo tool in the TypeScript ecosystem; its starter templates use `extends` + internal package pattern.
- **Nx** — enterprise monorepo tool; uses project references extensively for build caching.
- **T3 Turbo** — a popular T3 Stack monorepo starter with Prisma, tRPC, Next.js and Expo; ships a `tsconfig.base.json` + per-package extends.
- **pnpm workspaces** — the package manager of choice for most TypeScript monorepos; works with both project references and the internal package pattern.
- **Large open-source repos** — Remix, Radix UI, Chakra UI all use project references for their internal packages.

## Recap

- `tsconfig.base.json` with `extends` lets every package share strict settings without repetition.
- `composite: true` enables incremental builds and project references — other packages can declare a dependency on this one.
- Path aliases must be configured in both `tsconfig.json` (`paths`) and the bundler (Vite, webpack) — TypeScript only types-checks the alias, the bundler must resolve it at runtime.
- The "internal package" pattern imports TypeScript source directly (no build step) — ideal for packages that won't be published to npm.
- `tsc --build` respects project references and only rebuilds what changed, making CI fast even in large monorepos.
