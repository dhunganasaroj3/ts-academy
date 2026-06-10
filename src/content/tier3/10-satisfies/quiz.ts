import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/10-satisfies',
  questions: [
    {
      kind: 'mc',
      id: 't3-sat-1',
      prompt: 'What is the key difference between annotating with `: Record<string, string>` and using `satisfies Record<string, string>`?',
      choices: [
        'Annotation is a compile-time check; satisfies is a runtime check',
        'Annotation widens the type to `Record<string, string>` and loses the narrow inferred type; satisfies validates the shape but preserves the narrow inferred type',
        'satisfies is just a shorter alias for type annotation and works identically',
        'Annotation accepts only object types; satisfies works with any type',
      ],
      answer: 1,
      explanation:
        'With annotation, the variable\'s type IS `Record<string, string>` — specific literal types are gone. With `satisfies`, TypeScript checks the value matches the type, but the inferred type of the expression stays narrow. Literal properties remain their exact literal types.',
    },
    {
      kind: 'type-eval',
      id: 't3-sat-2',
      prompt: 'What is the type of `x.color`?',
      code: `const x = {
  color: '#ff0000',
  size: 42,
} satisfies Record<string, string | number>`,
      choices: [`string`, `string | number`, `'#ff0000'`, `number`],
      answer: 2,
      explanation:
        '`satisfies` validates that `color` matches `string | number` but keeps the *inferred* type of `color`, which is the literal `\'#ff0000\'`. If you had used `: Record<string, string | number>`, the type would be widened to `string | number`.',
    },
    {
      kind: 'tf',
      id: 't3-sat-3',
      prompt: '`satisfies` has a runtime cost because it wraps the value in a type-checking function.',
      answer: false,
      explanation:
        '`satisfies` is a purely compile-time operator. It performs type checking during TypeScript compilation and is completely erased before the code runs. There is zero runtime overhead.',
    },
    {
      kind: 'mc',
      id: 't3-sat-4',
      prompt: 'Given `const t = { a: [1, 2, 3] } satisfies { a: number[] }`, what is the type of `t.a`?',
      choices: [
        `number[]`,
        `[1, 2, 3]`,
        `readonly [1, 2, 3]`,
        `number[] | [1, 2, 3]`,
      ],
      answer: 0,
      explanation:
        'Without `as const`, the array `[1, 2, 3]` is inferred as `number[]` (widened). `satisfies` keeps the inferred type, which is `number[]` — not a literal tuple. To get `readonly [1, 2, 3]`, you would need `as const satisfies { a: readonly number[] }`.',
    },
    {
      kind: 'mc',
      id: 't3-sat-5',
      prompt: 'When should you prefer `satisfies` over a type annotation?',
      choices: [
        'Always — satisfies is strictly superior to annotation',
        'When you want to keep narrow (literal) types while also validating that the value matches a broader type',
        'Only when the value is an array',
        'When you want to prevent excess property checks',
      ],
      answer: 1,
      explanation:
        'Annotation is appropriate when you explicitly want to widen to the annotated type. `satisfies` is the right choice when you want both: shape validation against a wider type AND preservation of the narrow inferred type for downstream use.',
    },
    {
      kind: 'type-eval',
      id: 't3-sat-6',
      prompt: 'What does `SpacingUnit` evaluate to?',
      code: `const THEME = {
  spacing: [4, 8, 16] as const,
} satisfies { spacing: readonly number[] }
type SpacingUnit = typeof THEME.spacing[number]`,
      choices: [`number`, `4 | 8 | 16`, `readonly [4, 8, 16]`, `never`],
      answer: 1,
      explanation:
        '`as const` makes `spacing` the type `readonly [4, 8, 16]`. `satisfies` validates it matches `readonly number[]` and keeps the literal tuple. `typeof THEME.spacing[number]` indexes the tuple with `number`, producing the union of its element types: `4 | 8 | 16`.',
    },
  ],
}
