# The TypeScript Toolchain

When you work with TypeScript, several tools are in play at once — often without you noticing. Your editor is silently running one tool, your build step uses another, and CI runs a third. Understanding which tool does what helps you diagnose errors and set up projects correctly.

## tsc — the TypeScript compiler CLI

`tsc` is the official TypeScript compiler. You install it as a dev dependency and invoke it directly:

```ts
// Install (in a real terminal, not a playground):
// npm install -D typescript
// npx tsc --version
```

The two most common uses:

- `tsc --noEmit` — type-check the whole project without writing any output files. This is the command your CI pipeline runs.
- `tsc --watch` — continuously re-check as you edit, printing errors immediately. Useful in Node.js projects where you're not using a bundler.

`tsc` respects your `tsconfig.json` automatically when run from the project root. You can also point it at a specific config: `tsc -p tsconfig.build.json`.

## The editor is the main consumer

The TypeScript experience you use every day is not actually `tsc` running in a terminal. It's the **TypeScript Language Server** (`tsserver`) — a long-running process that your editor (VS Code, Neovim, WebStorm, etc.) talks to over a protocol called LSP.

The language server is what gives you:

- Red squiggles under type errors
- Autocomplete and IntelliSense
- Hover-to-see-type
- Go-to-definition across files
- Find all references / rename symbol

The language server uses the same compiler logic as `tsc`, but it's optimised for interactivity: it re-analyses only the changed file and its dependants, not the whole project.

**Practical implication:** if `tsc --noEmit` reports an error but your editor shows no squiggle (or vice versa), you likely have a `tsconfig.json` mismatch — perhaps the editor's TypeScript version differs from the project's, or `tsconfig.json` excludes some files. In VS Code, you can pin the workspace TypeScript version with the "Select TypeScript Version" command.

## tsx and ts-node — running TS directly

Sometimes you want to run a TypeScript file immediately without a separate build step. Two tools enable this:

- `ts-node` — the original; transpiles on the fly using `tsc`. Respects your `tsconfig.json`. Slower to start on large projects.
- `tsx` — a faster drop-in replacement built on esbuild. Strips types without checking them. Great for scripts and quick experiments.

```ts
// In a real terminal:
// npx tsx my-script.ts
// npx ts-node my-script.ts
```

For production servers, build first (`tsc` or a bundler) and run the compiled JavaScript. `tsx`/`ts-node` are development tools.

## Bundlers strip types — Vite, esbuild, SWC

When you use Vite, the TypeScript in your source files is processed by **esbuild** (or sometimes SWC). These tools are not TypeScript compilers — they are *transpilers*. They remove the TypeScript syntax as fast as possible and produce JavaScript, but they **do not type-check**.

This means:

- Vite builds succeed even when your code has type errors.
- The type-checking job is solely `tsc --noEmit`, run separately (in CI or your editor).
- This separation is intentional: bundling is fast because it skips the analysis that type-checking requires.

```ts playground
// This playground works exactly like Vite + esbuild does:
// Types are stripped, the JavaScript runs — even with a type error present.

// There is a deliberate type error below. Notice:
//   1. The red squiggle appears in the editor (language server caught it).
//   2. When you click Run, it still executes — esbuild stripped the type.

function double(n: number): number {
  return n * 2
}

const result: string = double(5)   // ← type error: number not assignable to string
console.log(result)                // → prints 10 — the type is gone at runtime!
```

This is not a bug — it's the design. Fix type errors to keep your codebase healthy, but know that a type error never directly causes a Vite build to fail unless you add a separate `tsc --noEmit` step.

## Where type-checking happens in CI

A typical CI pipeline looks like this:

```ts
// Example GitHub Actions steps (not a playground — just for illustration):
// 1.  npm ci                         (install deps)
// 2.  npx tsc -p tsconfig.app.json --noEmit   (type-check — fails on errors)
// 3.  npm run lint                   (ESLint)
// 4.  npm test                       (unit tests)
// 5.  npm run build                  (Vite build — fast, no type-checking)
```

Step 2 is the gate. If it fails, the workflow fails and the PR cannot merge. Steps 4 and 5 can succeed even with type errors (the tests run against bundled JS, and Vite doesn't type-check). This is why CI runs `tsc` explicitly.

```ts playground
// A small example showing what esbuild-as-runner means for you:
// Even annotating a variable with the wrong type doesn't affect the value.

interface Config {
  port: number
  host: string
}

// Intentional mistake: we're missing 'host'.
// TypeScript flags this — but if you click Run, it still works.
const cfg: Config = { port: 3000 } as Config

console.log('port:', cfg.port)
// The lesson: esbuild strips types, so runtime behavior is pure JavaScript.
// Your CI tsc step is what catches this before it ships.
```

## The full picture

| Tool | What it does | Type-checks? |
|------|-------------|--------------|
| `tsc` | Compiles TS → JS, or checks with `--noEmit` | Yes |
| TypeScript Language Server | Powers editor squiggles, autocomplete | Yes |
| esbuild / SWC | Strips types, bundles — used by Vite, tsx | No |
| `ts-node` | Runs TS with full tsc processing | Yes |
| `tsx` | Runs TS via esbuild — fast, no checking | No |

## Where you'll see this in real apps

- **VS Code + TypeScript** — VS Code ships a bundled TypeScript version. Pinning the workspace version to the project's `typescript` package (`node_modules/typescript`) ensures the editor and CI see identical errors.
- **Vite projects** — Vite's `vite build` never fails due to type errors. Teams add a separate `tsc --noEmit` script in `package.json` and call it in CI.
- **Next.js** — `next build` runs `tsc` internally and *does* fail on type errors (unlike Vite). This is configurable.
- **ESLint + `typescript-eslint`** — linting rules that use type information (like `@typescript-eslint/no-floating-promises`) require a running language service; they are separate from `tsc`.
- **Turborepo / Nx** — monorepo task runners cache the output of `tsc --noEmit` so only changed packages are re-checked in CI.
- **`tsup`** — a library bundler built on esbuild that also runs `tsc` for declaration file generation; shows the pattern of combining fast transpilation with a separate type-check step.

## Recap

- `tsc` is the official CLI: use `--noEmit` to type-check without emitting files; use `-p` to target a specific tsconfig.
- The editor runs the TypeScript Language Server — that's what powers squiggles, autocomplete, and hover types.
- Vite/esbuild/SWC strip types without checking them — fast, but type errors don't block the build.
- `tsx` is a fast development runner; `ts-node` is the classic alternative.
- CI type-checking is a separate `tsc --noEmit` step — it's the gate that keeps type errors out of production.
