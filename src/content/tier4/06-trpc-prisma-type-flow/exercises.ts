import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/06-trpc-prisma-type-flow/ex1',
    lessonId: 'tier4/06-trpc-prisma-type-flow',
    title: 'Build a mini typed router',
    difficulty: 'hard',
    instructions: `Implement \`ProcedureOutput<R, K>\` — a conditional type that extracts the output type of procedure \`K\` from router \`R\`.

Each procedure has the shape \`{ input: I; output: O; handler: (i: I) => O }\`. Given a router type and a key, produce the procedure's output type.

The tests verify several procedures from a sample router.`,
    starterCode: `type Procedure<Input, Output> = {
  input: Input
  output: Output
  handler: (input: Input) => Output
}

type Router = Record<string, Procedure<unknown, unknown>>

// Implement this:
type ProcedureOutput<R extends Router, K extends keyof R> = unknown
`,
    testCode: `
type AppRouter = {
  getUser: Procedure<{ id: string }, { id: string; name: string }>
  listPosts: Procedure<{ limit: number }, { id: string; title: string }[]>
  createPost: Procedure<{ title: string; body: string }, { id: string }>
}

type _cases = [
  Expect<Equal<ProcedureOutput<AppRouter, 'getUser'>, { id: string; name: string }>>,
  Expect<Equal<ProcedureOutput<AppRouter, 'listPosts'>, { id: string; title: string }[]>>,
  Expect<Equal<ProcedureOutput<AppRouter, 'createPost'>, { id: string }>>,
]
`,
    hints: [
      'The procedure type uses generics: `Procedure<Input, Output>`. You need to extract `Output`.',
      'Use conditional type: `R[K] extends Procedure<unknown, infer Out> ? Out : never`',
      'The full solution is a one-liner conditional type using `infer Out`.',
    ],
    solution: `type Procedure<Input, Output> = {
  input: Input
  output: Output
  handler: (input: Input) => Output
}

type Router = Record<string, Procedure<unknown, unknown>>

type ProcedureOutput<R extends Router, K extends keyof R> =
  R[K] extends Procedure<unknown, infer Out> ? Out : never
`,
  },
]
