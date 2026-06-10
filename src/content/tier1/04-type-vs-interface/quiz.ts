import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/04-type-vs-interface',
  questions: [
    {
      kind: 'mc',
      id: 't1-tvi-1',
      prompt: 'Which feature is ONLY available with `interface`, not `type`?',
      choices: [
        'Describing an object shape with properties',
        'Declaration merging (reopening and extending the same name)',
        'Using the type as a function parameter',
        'Extending another type with additional properties',
      ],
      answer: 1,
      explanation:
        'Declaration merging — writing the same interface name twice and having TypeScript combine both declarations — is unique to `interface`. A `type` alias cannot be reopened.',
    },
    {
      kind: 'mc',
      id: 't1-tvi-2',
      prompt: 'Which of these can ONLY be expressed with `type`, not `interface`?',
      choices: [
        '`{ id: number; name: string }`',
        '`extends Animal { breed: string }`',
        `'pending' | 'success' | 'error'`,
        'A shape with an index signature',
      ],
      answer: 2,
      explanation:
        'A union of string literals like `\'pending\' | \'success\' | \'error\'` requires `type`. Interfaces only describe object shapes — they cannot be a union of primitives.',
    },
    {
      kind: 'tf',
      id: 't1-tvi-3',
      prompt: 'A value typed with `interface Foo` can be passed where a `type Foo` of the same shape is expected.',
      answer: true,
      explanation:
        'TypeScript uses structural typing: compatibility is determined by shape, not by whether you used `interface` or `type`. A value satisfying one satisfies the other, as long as the properties match.',
    },
    {
      kind: 'type-eval',
      id: 't1-tvi-4',
      prompt: 'What does `A & B` produce?',
      code: `type A = { x: number }
type B = { y: string }
type C = A & B`,
      choices: [
        '`{ x: number } | { y: string }`',
        '`{ x: number; y: string }`',
        '`never`',
        '`{ x: number } & { y: string }` (not simplified)',
      ],
      answer: 1,
      explanation:
        'An intersection type `A & B` combines both shapes — the result must have ALL properties from both. So `C` is effectively `{ x: number; y: string }`.',
    },
    {
      kind: 'mc',
      id: 't1-tvi-5',
      prompt: 'Why do library authors typically prefer `interface` over `type` for exported shapes?',
      choices: [
        'Interfaces compile to smaller JavaScript output',
        'Interfaces are faster to type-check than type aliases',
        'Consumers can augment interfaces with declaration merging without modifying the library source',
        'Type aliases cannot extend other types',
      ],
      answer: 2,
      explanation:
        'Declaration merging lets consumers add properties to a library\'s exported interface in their own code — the classic example is adding properties to Express\'s `Request` interface or NextAuth\'s `Session`. This is impossible with `type` aliases.',
    },
  ],
}
