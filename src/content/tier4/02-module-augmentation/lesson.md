# Module & Global Augmentation

Declaration merging inside a single file is useful, but its true superpower is reaching **across module boundaries**: adding fields to types defined in another package's `.d.ts` file. This is called *module augmentation*.

The syntax looks like a `declare module` import — because it is. You're telling TypeScript: "re-open this module's exports and add to them."

## The pattern: extending Express Request

The classic example is adding the authenticated user to Express's `Request` type. Every library that does authentication — Passport, `express-jwt`, NextAuth — uses exactly this pattern:

```ts playground
// In real code this would be in src/types/express.d.ts
// Here we simulate it in one file.

// Simulate the library type (pretend this is in node_modules):
declare module 'fake-express' {
  interface Request {
    method: string
    path: string
  }
}

// Your augmentation — adds 'user' to Request:
declare module 'fake-express' {
  interface Request {
    user?: { id: string; email: string; role: 'admin' | 'user' }
  }
}

// Now both blocks merged — Request has method, path, AND user.
import type { Request } from 'fake-express'
declare const req: Request
console.log(typeof req.user)
```

The two `declare module 'fake-express'` blocks merge — this is exactly declaration merging, just across the module boundary.

## Critical rule: it must be a module

Module augmentation only works in a file that is already a **module** (has at least one `import` or `export`). A file with no imports/exports is a *script*, and its declarations go into the global scope. If you accidentally write augmentation in a script file, TypeScript silently ignores the `declare module` wrapper.

```ts
// BAD — this file has no import/export, so it's a script.
// The declare module below is meaningless.
declare module 'some-lib' {
  interface Options { extra: boolean }  // goes nowhere
}

// GOOD — add a dummy export to make it a module:
export {}

declare module 'some-lib' {
  interface Options { extra: boolean }  // correctly augments some-lib
}
```

Always put `export {}` at the top of a `.d.ts` augmentation file if it has no other exports.

## NextAuth: extending Session

NextAuth ships `Session` with only `user?: { name, email, image }`. You almost always need to add your database user ID. The pattern:

```ts playground
// Simulating NextAuth's types:
declare module 'fake-next-auth' {
  interface Session {
    user?: {
      name?: string
      email?: string
      image?: string
    }
  }
}

// Your project augments Session to add 'id' and 'role':
declare module 'fake-next-auth' {
  interface Session {
    user?: {
      name?: string
      email?: string
      image?: string
      id: string           // ← your additions
      role: 'admin' | 'user'
    }
  }
}

import type { Session } from 'fake-next-auth'
declare const session: Session
// session.user?.id and session.user?.role are now typed
console.log(session.user?.role ?? 'no session')
```

## Global augmentation: typed `process.env` and `window`

Sometimes you need to add to the *global* scope rather than a specific module. Use `declare global` inside any module file:

```ts playground
// Make this a module first:
export {}

// Extend the NodeJS namespace to type process.env keys:
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      NEXT_PUBLIC_API_URL: string
      NODE_ENV: 'development' | 'production' | 'test'
    }
  }
}

// Now process.env is fully typed:
declare const env: NodeJS.ProcessEnv
const dbUrl: string = env.DATABASE_URL
const apiUrl: string = env.NEXT_PUBLIC_API_URL
console.log('env keys typed:', dbUrl, apiUrl)
```

## Vite's `ImportMetaEnv`

Vite uses the same pattern for `import.meta.env`. You declare your own env variables in `env.d.ts`:

```ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_FEATURE_FLAG: 'on' | 'off'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

After this, `import.meta.env.VITE_API_URL` is typed as `string` instead of `any`.

## Extending `window` for analytics scripts

Third-party scripts (`Segment`, `Amplitude`, `Intercom`) attach themselves to `window`. Without augmentation, `window.analytics` is an error. With it:

```ts playground
export {}

declare global {
  interface Window {
    analytics: {
      track(event: string, props?: Record<string, unknown>): void
      identify(userId: string, traits?: Record<string, unknown>): void
      page(name?: string): void
    }
  }
}

// window.analytics is now fully typed everywhere in your project:
declare const w: Window & typeof globalThis
w.analytics.track('ButtonClicked', { label: 'Sign Up' })
console.log('window.analytics typed correctly')
```

## Path matching rules

When you write `declare module 'express-serve-static-core'`, TypeScript uses the **same resolution algorithm** as a real import to find the original module's types. The string must match exactly — the package name, not a relative path. If a library ships types in a sub-path (like `express` internally re-exporting from `express-serve-static-core`), augment the sub-path where the interface actually lives.

## Where you'll see this in real apps

- **Passport / express-jwt / Clerk** — all augment `express-serve-static-core`'s `Request` to add `user` or `auth`.
- **NextAuth v4/v5** — the starter template ships a `types/next-auth.d.ts` file that augments `Session` and `JWT`.
- **Vite projects** — `env.d.ts` with `ImportMetaEnv` augmentation is generated by `create-vite` scaffolding.
- **Prisma** — augments `PrismaClient` types at `@prisma/client`; your schema drives what's available.
- **Jest / Vitest custom matchers** — extend `jest.Matchers` / `vi.Assertion` so custom matchers have types.

## Recap

- `declare module 'pkg' { interface Foo { ... } }` re-opens a module and merges new members into its exported types.
- The file must be a **module** (at least one `import`/`export`, or a bare `export {}`).
- `declare global { ... }` augments the global scope — used for `window`, `process.env`, `NodeJS.ProcessEnv`.
- The module path string must match exactly how TypeScript resolves the original package.
- This is the canonical pattern for authentication libraries, Vite env vars, and any third-party script that extends the global.
