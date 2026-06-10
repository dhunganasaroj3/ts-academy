import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/08-type-performance/ex1',
    lessonId: 'tier4/08-type-performance',
    title: 'Stop a distributive blowup',
    difficulty: 'medium',
    instructions: `\`IsStringOrNumber<T>\` is currently distributive — when passed a union, it checks each member separately. For performance-sensitive code, you sometimes want a non-distributive version.

Fix \`IsStringOrNumber\` so it:
- Returns \`true\` if \`T\` is exactly \`string\` or exactly \`number\` (not a union that includes them).
- Returns \`false\` for unions like \`string | boolean\`.
- Is non-distributive (wrap in brackets to prevent distribution).`,
    starterCode: `// Currently distributive — checks each union member:
type IsStringOrNumber<T> = T extends string | number ? true : false
// IsStringOrNumber<string | boolean> → true | false (distributive!)
`,
    testCode: `
type _cases = [
  Expect<Equal<IsStringOrNumber<string>, true>>,
  Expect<Equal<IsStringOrNumber<number>, true>>,
  // Non-distributive: string | boolean as a whole does NOT extend string | number
  Expect<Equal<IsStringOrNumber<string | boolean>, false>>,
  Expect<Equal<IsStringOrNumber<boolean>, false>>,
]
`,
    hints: [
      'Wrap both sides in `[]` to prevent distribution: `[T] extends [string | number] ? true : false`.',
      '`[string | boolean] extends [string | number]` is false because `boolean` is not assignable to `string | number`.',
      'The fix is a single character change to each side of the `extends`.',
    ],
    solution: `type IsStringOrNumber<T> = [T] extends [string | number] ? true : false
`,
  },
]
