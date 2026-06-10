# TS Academy — TypeScript 0 → Hero

An interactive, fully offline-capable TypeScript course that runs entirely in
your browser. Built for JavaScript developers: 50 lessons across 5 tiers, ~250
quiz questions, ~90 type-challenges-style exercises validated by the real
TypeScript compiler, and a live playground — every concept paired with where
you'll actually use it in real apps.

## Run it

```sh
pnpm install
pnpm dev          # http://localhost:5173
```

## The curriculum

| Tier | Focus | Lessons |
|------|-------|---------|
| 0 — Setup & Mindset | why TS, type erasure, tsconfig, tooling | 4 |
| 1 — Beginner | primitives, inference, literals, type vs interface, functions, structural typing | 10 |
| 2 — Intermediate | unions, discriminated unions, narrowing, generics, utility types, classes, strict flags | 14 |
| 3 — Advanced | conditional/mapped/template-literal types, infer, recursion, branded types, variance | 12 |
| 4 — Expert | declaration merging, decorators, React generics, zod, tRPC/Prisma, monorepos, builders | 10 |

Each lesson: doc with embedded **runnable playgrounds** → **quiz** with instant
feedback → **exercises** checked by the TS compiler. Each tier ends with an exam.
Progress lives in localStorage (export/import buttons on the Home page).

## How it works

- **Editor**: monaco-editor with the TypeScript worker (the real `tsc` language
  service) — live squiggles, hovers, autocomplete. `moduleDetection: Force`
  isolates every snippet so dozens of editors coexist on one page.
- **Run**: esbuild-wasm bundles the snippet in-browser (npm imports resolve via
  esm.sh — those snippets are marked `npm · online`), executes it in a sandboxed
  iframe (`allow-scripts` only), console output streams back via postMessage.
- **Exercise checking**: your code + the exercise's test assertions
  (`Expect<Equal<X, Y>>`, type-challenges style) go into a hidden Monaco model;
  pass = zero compiler diagnostics, and `any` / `@ts-ignore` are rejected.
- **Fast syntax errors**: OXC parser (wasm) provides instant parse errors ahead
  of the TS worker round-trip.

## Scripts

```sh
pnpm dev        # dev server
pnpm build      # typecheck (tsc -b) + production build
pnpm preview    # serve the production build at /ts-academy/
pnpm lint       # eslint
pnpm validate   # content integrity (manifest↔folders, quiz answers, md sections)
pnpm smoke      # e2e smoke test (needs `pnpm dev` running; pass a base URL for preview)
node e2e/sweep.mjs   # load every lesson + exam route, assert no render errors
```

## Adding content

Read `docs/AUTHORING.md`. Each lesson is a folder under
`src/content/<tier>/<slug>/` with `lesson.md` (`​```ts playground` fences become
live editors), `quiz.ts` and `exercises.ts` — all type-checked by `tsc` and
gated by `pnpm validate`. Register lessons in `src/content/manifest.ts`.
