import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/01-primitives-and-inference',
  questions: [
    {
      kind: 'type-eval',
      id: 't1-pi-1',
      prompt: 'What type does TypeScript infer for `x`?',
      code: `const x = 42`,
      choices: ['number', '42', 'bigint', 'any'],
      answer: 1,
      explanation:
        '`const` bindings keep the literal value because the variable can never be reassigned. So TypeScript infers the literal type `42`, not the wider `number`.',
    },
    {
      kind: 'type-eval',
      id: 't1-pi-2',
      prompt: 'What type does TypeScript infer for `y`?',
      code: `let y = 'hello'`,
      choices: [`'hello'`, 'string', 'unknown', 'any'],
      answer: 1,
      explanation:
        '`let` widens to the base primitive because you might reassign it. So the inferred type is `string`, not the literal `\'hello\'`.',
    },
    {
      kind: 'mc',
      id: 't1-pi-3',
      prompt: 'Which location in TypeScript code almost always requires a type annotation?',
      choices: [
        'Local variable declarations',
        'Function parameters',
        'const declarations',
        'Array literals',
      ],
      answer: 1,
      explanation:
        'TypeScript cannot infer what a caller will pass, so function parameters have no inferred type — you must annotate them. Local variables and return types are usually inferred correctly.',
    },
    {
      kind: 'tf',
      id: 't1-pi-4',
      prompt: 'TypeScript has a `bigint` primitive type that is separate from `number`.',
      answer: true,
      explanation:
        '`bigint` (values like `9007199254740993n`) and `number` are distinct primitive types in TypeScript. You cannot assign one to the other without an explicit conversion.',
    },
    {
      kind: 'mc',
      id: 't1-pi-5',
      prompt: 'You declare `let status = "idle"` and later try to assign `status = 123`. What happens?',
      choices: [
        'TypeScript allows it because let can hold any value',
        'TypeScript errors because `status` was inferred as `string`',
        'TypeScript widens status to `string | number` automatically',
        'TypeScript infers `any` for status',
      ],
      answer: 1,
      explanation:
        'TypeScript inferred `string` from the initial `"idle"`. Assigning a `number` later violates that inferred type, so you get a type error. If you need both, declare `let status: string | number = "idle"` explicitly.',
    },
    {
      kind: 'type-eval',
      id: 't1-pi-6',
      prompt: 'What is the return type TypeScript infers for `add`?',
      code: `function add(a: number, b: number) {
  return a + b
}`,
      choices: ['any', 'void', 'number', 'string | number'],
      answer: 2,
      explanation:
        'TypeScript infers the return type from the function body. Since `a + b` where both are `number` always produces a `number`, the inferred return type is `number`.',
    },
  ],
}
