import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/06-trpc-prisma-type-flow',
  questions: [
    {
      kind: 'mc',
      id: 't4-trpc-1',
      prompt: 'How does tRPC share the server\'s procedure types with the client without sending server code to the browser?',
      choices: [
        'tRPC compiles the router to a JSON schema at build time',
        'The client uses `import type { AppRouter }` — a type-only import that is erased at runtime',
        'tRPC generates a `.d.ts` file during `npm run dev` that the client imports',
        'Both server and client share a `types.ts` file where all types are manually declared',
      ],
      answer: 1,
      explanation:
        '`import type` is erased entirely by the bundler — no server code reaches the browser. TypeScript still uses the type for compile-time checking. This is the key insight: types flow across the boundary, not code.',
    },
    {
      kind: 'mc',
      id: 't4-trpc-2',
      prompt: 'What TypeScript feature does tRPC use to extract the output type of each procedure from the router type?',
      choices: [
        'Declaration merging',
        'Conditional types with `infer`',
        'Template literal types',
        'Mapped types with `as`',
      ],
      answer: 1,
      explanation:
        'Conditional types like `R[K] extends Procedure<unknown, infer Out> ? Out : never` extract the output type from each procedure. This is the same `infer` keyword you saw in the `ReturnType<F>` utility type.',
    },
    {
      kind: 'tf',
      id: 't4-trpc-3',
      prompt: 'Prisma generates TypeScript types at runtime when you call `prisma.user.findUnique()`.',
      answer: false,
      explanation:
        'Prisma generates types at development time when you run `npx prisma generate`. The generated types live in `node_modules/@prisma/client`. At runtime, Prisma is just a regular database client — the TypeScript types are long gone (type erasure).',
    },
    {
      kind: 'type-eval',
      id: 't4-trpc-4',
      prompt: 'What is `Route` in this snippet?',
      code: `type RouterKeys<R extends Record<string, unknown>> = {
  [K in keyof R & string]: R[K] extends Record<string, unknown>
    ? \`\${K}.\${string & keyof R[K]}\`
    : K
}[keyof R & string]

type Route = RouterKeys<{
  user: { getById: unknown; list: unknown }
}>`,
      choices: [
        `'user'`,
        `'user.getById' | 'user.list'`,
        `'getById' | 'list'`,
        `string`,
      ],
      answer: 1,
      explanation:
        '`user` maps to a nested record, so it becomes the template literal `\'user.getById\' | \'user.list\'`. This is how tRPC generates its dotted path types from the nested router structure.',
    },
    {
      kind: 'mc',
      id: 't4-trpc-5',
      prompt: 'In the T3 Stack, what is the flow that gives the frontend type-safe access to a Prisma model?',
      choices: [
        'schema.prisma → Prisma generate → Prisma types → tRPC procedure → AppRouter → client import type',
        'tRPC schema → TypeScript compiler → Prisma client → browser bundle',
        'Zod schema → prisma generate → tRPC router → server bundle',
        'TypeScript interface → Prisma migration → generated API → client fetch',
      ],
      answer: 0,
      explanation:
        '`schema.prisma` is the source of truth. `prisma generate` turns it into TypeScript types. The tRPC procedure uses those types as its return type. `AppRouter = typeof appRouter` captures the procedure\'s inferred return. The client imports `AppRouter` as a type and gets fully typed access.',
    },
  ],
}
