import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/05-zod-and-zinfer/ex1',
    lessonId: 'tier4/05-zod-and-zinfer',
    title: 'Implement InferSchema for a mini schema DSL',
    difficulty: 'hard',
    instructions: `You are building a tiny schema DSL (like a mini-Zod). The schema objects use a discriminated union on the \`type\` field:

\`\`\`ts
{ type: 'string' }           → string
{ type: 'number' }           → number
{ type: 'boolean' }          → boolean
{ type: 'object'; fields: { [K: string]: Schema } }  → { [K in keyof fields]: InferSchema<fields[K]> }
{ type: 'array'; item: Schema }   → InferSchema<item>[]
\`\`\`

Implement \`InferSchema<S>\` so that the test cases pass. Use conditional types with \`infer\`.`,
    starterCode: `type Schema =
  | { type: 'string' }
  | { type: 'number' }
  | { type: 'boolean' }
  | { type: 'object'; fields: Record<string, Schema> }
  | { type: 'array'; item: Schema }

// Implement InferSchema<S> here:
type InferSchema<S extends Schema> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<InferSchema<{ type: 'string' }>, string>>,
  Expect<Equal<InferSchema<{ type: 'number' }>, number>>,
  Expect<Equal<InferSchema<{ type: 'boolean' }>, boolean>>,
  Expect<Equal<
    InferSchema<{ type: 'array'; item: { type: 'string' } }>,
    string[]
  >>,
  Expect<Equal<
    InferSchema<{
      type: 'object'
      fields: { id: { type: 'number' }; name: { type: 'string' } }
    }>,
    { id: number; name: string }
  >>,
]
`,
    hints: [
      'Use a conditional type that branches on `S extends { type: ... }`.',
      'For `object`, map over `S[\'fields\']` using a mapped type: `{ [K in keyof S[\'fields\']]: InferSchema<S[\'fields\'][K]> }`.',
      `\`\`\`ts
type InferSchema<S extends Schema> =
  S extends { type: 'string' } ? string :
  S extends { type: 'number' } ? number :
  S extends { type: 'boolean' } ? boolean :
  S extends { type: 'array'; item: infer I extends Schema } ? InferSchema<I>[] :
  S extends { type: 'object'; fields: infer F extends Record<string, Schema> }
    ? { [K in keyof F]: InferSchema<F[K]> }
  : never
\`\`\``,
    ],
    solution: `type Schema =
  | { type: 'string' }
  | { type: 'number' }
  | { type: 'boolean' }
  | { type: 'object'; fields: Record<string, Schema> }
  | { type: 'array'; item: Schema }

type InferSchema<S extends Schema> =
  S extends { type: 'string' } ? string :
  S extends { type: 'number' } ? number :
  S extends { type: 'boolean' } ? boolean :
  S extends { type: 'array'; item: infer I extends Schema } ? InferSchema<I>[] :
  S extends { type: 'object'; fields: infer F extends Record<string, Schema> }
    ? { [K in keyof F]: InferSchema<F[K]> }
  : never
`,
  },
]
