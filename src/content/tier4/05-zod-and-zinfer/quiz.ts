import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/05-zod-and-zinfer',
  questions: [
    {
      kind: 'mc',
      id: 't4-zod-1',
      prompt: 'What is the main advantage of using `z.infer<typeof MySchema>` instead of writing a separate TypeScript interface?',
      choices: [
        'Zod schemas are faster to evaluate at runtime than TypeScript interfaces',
        'The TypeScript type and the runtime validator are derived from the same source and cannot drift',
        'Zod types include runtime default values that interfaces cannot',
        'TypeScript interfaces cannot model optional fields',
      ],
      answer: 1,
      explanation:
        'When you write a separate interface and a separate Zod schema, they can get out of sync as the code evolves. `z.infer` derives the TypeScript type from the schema itself — one change to the schema updates both the validator and the type simultaneously.',
    },
    {
      kind: 'type-eval',
      id: 't4-zod-2',
      prompt: 'What does `r.data` evaluate to when `r.success` is true?',
      code: `import { z } from 'zod'
const Schema = z.object({ id: z.string(), score: z.number() })
const r = Schema.safeParse({ id: 'x', score: 42 })
// Assume r.success === true
type D = typeof r extends { success: true; data: infer T } ? T : never`,
      choices: [
        `{ id: string; score: number }`,
        `{ id: unknown; score: unknown }`,
        `unknown`,
        `never`,
      ],
      answer: 0,
      explanation:
        'When `safeParse` succeeds, `r` narrows to `{ success: true; data: z.infer<typeof Schema> }`. `z.infer` of `z.object({ id: z.string(), score: z.number() })` is `{ id: string; score: number }`.',
    },
    {
      kind: 'mc',
      id: 't4-zod-3',
      prompt: 'What is the TypeScript type of `result.data` after `const result = z.string().datetime().transform(s => new Date(s)).safeParse("2024-01-01T00:00:00.000Z")` when `result.success` is true?',
      choices: ['`string`', '`Date`', '`string | Date`', '`unknown`'],
      answer: 1,
      explanation:
        '`transform` changes the inferred type. `.transform(s => new Date(s))` makes the schema\'s output type `Date` instead of `string`. `z.infer` picks up the output type, not the input type.',
    },
    {
      kind: 'tf',
      id: 't4-zod-4',
      prompt: '`safeParse` never throws — it always returns an object with a `success` boolean field.',
      answer: true,
      explanation:
        '`safeParse` catches all internal Zod errors and wraps them in `{ success: false; error: ZodError }`. This is the safe alternative to `parse` (which throws). The discriminated union return type lets TypeScript narrow `data` vs `error` based on `success`.',
    },
    {
      kind: 'mc',
      id: 't4-zod-5',
      prompt: 'What does `z.string().email().brand<\'Email\'>()` add beyond basic email validation?',
      choices: [
        'It sends a confirmation email to verify the address exists',
        'It adds a runtime property `__brand: "Email"` to the string at runtime',
        'It creates a nominal type — a plain `string` cannot be assigned where `Email` is expected without going through the schema',
        'It restricts the string to only contain ASCII characters',
      ],
      answer: 2,
      explanation:
        'Branding is purely a TypeScript-level feature. The runtime value is still a plain string. The brand adds a phantom property to the inferred type so TypeScript treats `Email` as distinct from `string` — this prevents accidentally passing an unvalidated string where a validated email is required.',
    },
  ],
}
