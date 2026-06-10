import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/03-literal-types',
  questions: [
    {
      kind: 'type-eval',
      id: 't1-lit-1',
      prompt: 'What is the inferred type of `m`?',
      code: `let m = 'GET'`,
      choices: [`'GET'`, `string`, `'GET' | string`, `any`],
      answer: 1,
      explanation:
        '`let` bindings widen literals: TypeScript assumes `m` may be reassigned to any other string, so it infers `string`. With `const m = \'GET\'` it would stay the literal type `\'GET\'`.',
    },
    {
      kind: 'type-eval',
      id: 't1-lit-2',
      prompt: 'What is the type of `config.kind`?',
      code: `const config = { kind: 'circle', radius: 4 } as const`,
      choices: [`string`, `'circle'`, `readonly 'circle'`, `unknown`],
      answer: 1,
      explanation:
        '`as const` keeps every property at its literal type (and makes it readonly). The *property itself* is readonly, but its type is the literal `\'circle\'`.',
    },
    {
      kind: 'mc',
      id: 't1-lit-3',
      prompt: 'Which type best models a component size prop that accepts only "sm", "md" or "lg"?',
      choices: [
        `size: string`,
        `size: 'sm' | 'md' | 'lg'`,
        `size: String`,
        `size: ['sm', 'md', 'lg']`,
      ],
      answer: 1,
      explanation:
        'A union of literals restricts the prop to exactly the valid values and gives autocomplete. `string` allows typos; the tuple type means an *array* of those three strings, not one of them.',
    },
    {
      kind: 'tf',
      id: 't1-lit-4',
      prompt: 'The type `true | false` is the same as `boolean`.',
      answer: true,
      explanation:
        '`boolean` is literally the union of the two boolean literal types. TypeScript even displays it that way when distributing over boolean.',
    },
    {
      kind: 'mc',
      id: 't1-lit-5',
      prompt: 'Why does this fail?\nA function expects `m: \'GET\' | \'POST\'` and you pass a variable declared as `let method = \'GET\'`.',
      choices: [
        "Strings can't be passed to union parameters",
        'The variable was widened to string, which is broader than the union',
        "The union only accepts const variables",
        "It doesn't fail — TypeScript narrows automatically here",
      ],
      answer: 1,
      explanation:
        'The `let` widened `method` to `string`. A `string` might be anything, so it is not assignable to the narrower union. Fix with `const`, an explicit annotation, or `as const`.',
    },
  ],
}
