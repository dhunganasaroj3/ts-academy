import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: 'tier4',
  title: 'Tier 4 Exam — Expert: Real-World Patterns & Ecosystem',
  ask: 15,
  passPct: 80,
  questions: [
    // ── 01-declaration-merging ───────────────────────────────────────────────
    {
      kind: 'tf',
      id: 't4-exam-1',
      prompt: 'Two `interface Foo` declarations in the same scope merge into one interface with all properties from both blocks.',
      answer: true,
      explanation:
        'Declaration merging is the defining behaviour of TypeScript interfaces: multiple blocks with the same name are merged into one. `type` aliases cannot do this — a duplicate `type` name is always an error.',
    },
    {
      kind: 'mc',
      id: 't4-exam-2',
      prompt: 'Which pattern lets an authentication library (e.g. Passport) add a `user` property to Express\'s `Request` type without modifying the library source?',
      choices: [
        'Extending `Request` with a new class',
        'Declaring `interface Request` again in a project `.d.ts` file (declaration merging)',
        'Casting `req as any` and adding the property at runtime',
        'Using `Omit<Request, "user"> & { user: User }` in every route handler',
      ],
      answer: 1,
      explanation:
        'Declaration merging is exactly why Express\'s types are designed with interfaces: you can add to them in your own project without touching `node_modules`. A second `interface Request { user?: User }` block merges with the library\'s declaration.',
    },
    // ── 02-module-augmentation ───────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-3',
      prompt: 'You write `declare module "next-auth" { interface Session { userId: string } }` in a new file. The augmentation doesn\'t work. What is the most likely cause?',
      choices: [
        'The module path is wrong — it should be `"next-auth/core"`',
        'The file has no `import` or `export` statement, so it\'s treated as a script, not a module',
        'Session is a `type`, not an `interface`, so it cannot be augmented',
        'Module augmentation requires `/// <reference types="next-auth" />`',
      ],
      answer: 1,
      explanation:
        'Module augmentation requires the file to be a module. Without any `import` or `export`, the file is a global script — `declare module` in a script is an ambient module declaration, not augmentation. Add `export {}` to make it a module.',
    },
    {
      kind: 'mc',
      id: 't4-exam-4',
      prompt: 'You want to type `import.meta.env.VITE_API_URL` as `string` in a Vite project. Where do you write the declaration?',
      choices: [
        'In `vite.config.ts` under `define: { VITE_API_URL: string }`',
        'In an `env.d.ts` file, augmenting `interface ImportMetaEnv { VITE_API_URL: string }`',
        'In `tsconfig.json` under `compilerOptions.env`',
        'In `.env` file — Vite automatically types env variables from `.env`',
      ],
      answer: 1,
      explanation:
        'Vite\'s `ImportMetaEnv` interface is designed to be augmented. You add a reference to `vite/client` and extend `ImportMetaEnv` in a `.d.ts` file. Vite does not automatically generate types from `.env` files.',
    },
    // ── 03-decorators ────────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-5',
      prompt: 'A method decorator in TypeScript 5 standard decorators receives two arguments. What are they?',
      choices: [
        'The class prototype and the property descriptor',
        'The method function itself, and a `ClassMethodDecoratorContext` object',
        'The class constructor and the method name string',
        'The instance and the method name symbol',
      ],
      answer: 1,
      explanation:
        'Standard decorators (TS 5) changed the signature from the legacy form. A method decorator now receives the original method function as `target` and a `ClassMethodDecoratorContext` as `ctx`. The context has `kind`, `name`, `static`, `private`, and `addInitializer`.',
    },
    {
      kind: 'tf',
      id: 't4-exam-6',
      prompt: 'A NestJS `@Get(\'/users\')` decorator registers the route by directly calling `app.get(\'/users\', handler)` on Express at class-definition time.',
      answer: false,
      explanation:
        'NestJS decorators store metadata via `Reflect.defineMetadata` when the class is defined. The actual Express/Fastify route registration happens later, at bootstrap time, when NestJS reads all the metadata and wires up the router. The decorator is a metadata writer, not a direct framework call.',
    },
    // ── 04-react-generics-patterns ───────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-7',
      prompt: 'In a `.tsx` file, `const identity = <T>(x: T) => x` fails to parse. What is the fix?',
      choices: [
        '`const identity = <T extends unknown>(x: T) => x`',
        '`const identity = <T,>(x: T) => x` (trailing comma)',
        '`const identity = function<T>(x: T) { return x }`',
        'Both B and C are valid fixes',
      ],
      answer: 3,
      explanation:
        'The trailing comma `<T,>` disambiguates from JSX in `.tsx` files. A `function` keyword declaration is also unambiguous. Both are valid fixes. The `extends unknown` constraint also works but adds an unnecessary constraint.',
    },
    {
      kind: 'type-eval',
      id: 't4-exam-8',
      prompt: 'What is the inferred type of `data` from `useToggle`?',
      code: `function useToggle(initial: boolean) {
  return [initial, () => {}] as const
}
const [data] = useToggle(false)`,
      choices: ['`boolean | (() => void)`', '`boolean`', '`false`', '`unknown`'],
      answer: 1,
      explanation:
        '`as const` on a tuple produces `readonly [boolean, () => void]`. Destructuring the first element gives `boolean` (not `false` — the initial value widens to `boolean` because it\'s a function parameter). Without `as const`, the type would be `(boolean | (() => void))[]` and `data` would have type `boolean | (() => void)`.',
    },
    // ── 05-zod-and-zinfer ────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-9',
      prompt: 'A team member suggests: "Just write a TypeScript interface for the API response — no need for Zod." What does Zod provide that the interface cannot?',
      choices: [
        'Zod schemas are faster for TypeScript to check than interfaces',
        'Zod validates the actual runtime data; an interface only types it at compile time and disappears at runtime',
        'Zod generates documentation automatically',
        'Interfaces cannot model optional fields',
      ],
      answer: 1,
      explanation:
        'TypeScript types are erased at runtime. An interface tells the compiler "trust me, this is the shape" — it does not actually inspect the data. Zod\'s `safeParse` validates the data AT runtime and only returns the typed value if it matches the schema. This is the payoff of the type-erasure lesson: types lie, Zod checks.',
    },
    {
      kind: 'type-eval',
      id: 't4-exam-10',
      prompt: 'What is `T` after this transform?',
      code: `import { z } from 'zod'
const schema = z.string().transform(s => parseInt(s, 10))
type T = z.infer<typeof schema>`,
      choices: ['`string`', '`number`', '`string | number`', '`unknown`'],
      answer: 1,
      explanation:
        '`transform` changes the output type. `.transform(s => parseInt(s, 10))` transforms `string` input into a `number` output. `z.infer` picks up the OUTPUT type (not the input), so `T` is `number`.',
    },
    // ── 06-trpc-prisma-type-flow ─────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-11',
      prompt: 'In a tRPC setup, the client imports `AppRouter` from the server file. What kind of import should this be?',
      choices: [
        'A regular `import { AppRouter } from "../server/router"` (includes runtime code)',
        'An `import type { AppRouter } from "../server/router"` (type only, erased at build)',
        'A dynamic `import("../server/router").then(m => m.AppRouter)`',
        'A `require("../server/router").AppRouter`',
      ],
      answer: 1,
      explanation:
        '`import type` is erased entirely by the bundler — no server code reaches the client bundle. TypeScript still uses the type for compile-time checking. Using a regular `import` would bundle server code (database clients, secrets) into the browser bundle.',
    },
    // ── 07-monorepo-tsconfig ─────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-12',
      prompt: 'In a monorepo, you add `"paths": { "@myapp/ui": ["../ui/src/index.ts"] }` to tsconfig. VS Code is happy but the app crashes at runtime. What is missing?',
      choices: [
        '`composite: true` in the UI package\'s tsconfig',
        'A matching alias in the bundler config (Vite `resolve.alias`, webpack `resolve.alias`)',
        'A `/// <reference path>` directive pointing to the UI package',
        '`"moduleResolution": "NodeNext"` in the root tsconfig',
      ],
      answer: 1,
      explanation:
        'TypeScript\'s `paths` is only for the type-checker. The bundler (Vite, webpack, esbuild) needs its own alias configuration to resolve the import at bundle time. Without the bundler alias, the import resolves as `"@myapp/ui"` literally — a non-existent module — and the app crashes.',
    },
    // ── 08-type-performance ──────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-13',
      prompt: 'Which tsconfig flag enables caching of type-check state between runs, reducing subsequent `tsc` times?',
      choices: [
        '`"cache": true`',
        '`"incremental": true`',
        '`"composite": true` (implies incremental)',
        'Both B and C are correct',
      ],
      answer: 3,
      explanation:
        '`"incremental": true` enables standalone `.tsbuildinfo` caching. `"composite": true` implies incremental (it is required for project references). Both flags enable the caching mechanism, just in different contexts.',
    },
    // ── 09-builder-pattern ───────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-14',
      prompt: 'In a typed query builder, `.select("id", "name")` returns `Query<Table, "id" | "name">` and `.execute()` returns `Pick<Table, Selected>[]`. What does TypeScript give you for free after this?',
      choices: [
        'TypeScript validates that "id" and "name" are valid column names in the database',
        'The result type is statically known to be `{ id: ...; name: ... }[]` — accessing unselected columns is a compile error',
        'The query is automatically optimised to fetch only those columns',
        'TypeScript will warn if the query is called without `.limit()`',
      ],
      answer: 1,
      explanation:
        '`Pick<Table, "id" | "name">` produces a type with only those two properties. If you try to access `.email` on the result, TypeScript reports a type error — at compile time. This eliminates an entire class of runtime "undefined property" bugs.',
    },
    // ── 10-type-testing ──────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't4-exam-15',
      prompt: 'A library ships a utility type `Flatten<T>`. After a TS version upgrade, `Flatten<string[]>` now returns `unknown` instead of `string`. Which test would have caught this regression?',
      choices: [
        '`const x: string = {} as Flatten<string[]>` — a plain assignment test',
        '`Expect<Equal<Flatten<string[]>, string>>` — an exact equality assertion',
        '`Flatten<string[]> extends string` — a conditional type check',
        'A unit test that calls `Flatten` at runtime',
      ],
      answer: 1,
      explanation:
        '`unknown` is assignable to `string` via `const x: string = {} as unknown as string` — a plain assignment wouldn\'t catch this. `A extends B ? B extends A` also passes for `unknown` in some cases. `Expect<Equal<...>>` uses a function-based trick that correctly identifies `unknown` as not equal to `string`. Types cannot be called at runtime — they don\'t exist.',
    },
    {
      kind: 'tf',
      id: 't4-exam-16',
      prompt: 'An exercise in this app passes the checker when `Expect<Equal<ActualType, ExpectedType>>` resolves to `Expect<false>`.',
      answer: false,
      explanation:
        '`Expect<T extends true>` requires `T` to be `true`. If `Equal<A, B>` is `false`, then `Expect<false>` tries to satisfy `false extends true` — which fails — and TypeScript emits a diagnostic. The checker running `tsc --noEmit` sees this diagnostic and marks the exercise as failing.',
    },
    {
      kind: 'mc',
      id: 't4-exam-17',
      prompt: 'What is `tsd` primarily used for?',
      choices: [
        'Generating TypeScript declaration files from JavaScript source',
        'Running type assertions in `.test-d.ts` files for npm library packages',
        'Bundling TypeScript projects with tree-shaking',
        'Linting TypeScript code for style violations',
      ],
      answer: 1,
      explanation:
        '`tsd` (TypeScript Definition Tester) is a dedicated tool for testing the type signatures of npm packages. Library authors write `.test-d.ts` files with `expectType` and `expectError` assertions; `npx tsd` runs them in CI.',
    },
    {
      kind: 'mc',
      id: 't4-exam-18',
      prompt: 'Which of the following is a sign that a type regression has occurred silently?',
      choices: [
        'A runtime error in the browser console',
        'A TypeScript error in the IDE with a red underline',
        'A utility type that previously returned `string` now returns `string | undefined` without any compilation error at call sites that use it permissively',
        'A failed `npm install`',
      ],
      answer: 2,
      explanation:
        'Type regressions are silent when they widen a type in a way that is still technically valid: `string | undefined` is assignable to `unknown`, and call sites that don\'t check strictly won\'t notice. Without a type test (`Expect<Equal<Result, string>>`), this regression passes `tsc` without error.',
    },
    {
      kind: 'type-eval',
      id: 't4-exam-19',
      prompt: 'What does `B` evaluate to given this `Equal` implementation?',
      code: `type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? true
    : false

type B = Equal<any, string>`,
      choices: ['`true`', '`false`', '`boolean`', '`unknown`'],
      answer: 1,
      explanation:
        '`any` is not truly equal to `string`. The function-based `Equal` type correctly returns `false` for `Equal<any, string>`. A simpler bidirectional assignability check (`any extends string ? string extends any ? true : false : false`) would return `true` because `any` satisfies both directions — the function trick avoids this.',
    },
    {
      kind: 'mc',
      id: 't4-exam-20',
      prompt: 'In a monorepo, `tsc --build packages/web` will:',
      choices: [
        'Only type-check `packages/web` — it ignores referenced packages',
        'Check `packages/web` and rebuild any referenced packages (e.g. `packages/api`) whose `.tsbuildinfo` is stale',
        'Build all packages in the monorepo in parallel',
        'Emit JavaScript for `packages/web` but not for referenced packages',
      ],
      answer: 1,
      explanation:
        '`tsc --build` respects the `references` array. It checks the `.tsbuildinfo` of each referenced package and rebuilds any that are stale before building the target package. This is the incremental build mechanism that makes monorepo CI fast.',
    },
  ],
}
