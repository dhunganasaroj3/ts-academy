import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/06-template-literal-types/ex1',
    lessonId: 'tier3/06-template-literal-types',
    title: 'Generate event handler names',
    difficulty: 'medium',
    instructions:
      'Implement `HandlerName<E>` so that `\'click\'` becomes `\'onClick\'`, `\'mouse-down\'` is out of scope — just single words. Use a template literal type with an intrinsic helper.',
    starterCode: `// 'click' -> 'onClick', 'focus' -> 'onFocus'
type HandlerName<E extends string> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<HandlerName<'click'>, 'onClick'>>,
  Expect<Equal<HandlerName<'focus'>, 'onFocus'>>,
  Expect<Equal<HandlerName<'click' | 'blur'>, 'onClick' | 'onBlur'>>,
]
`,
    hints: [
      'You need to prefix with `on` and capitalize the event name.',
      'Combine a template literal with `Capitalize<E>`.',
      "type HandlerName<E extends string> = `on${Capitalize<E>}`",
    ],
    solution: `type HandlerName<E extends string> = \`on\${Capitalize<E>}\`
`,
  },
  {
    id: 'tier3/06-template-literal-types/ex2',
    lessonId: 'tier3/06-template-literal-types',
    title: 'Split a path into segments',
    difficulty: 'hard',
    instructions:
      'Implement `Split<S>` that turns `\'a/b/c\'` into the tuple `[\'a\', \'b\', \'c\']`. You will need recursion: match the first segment with `infer`, then recurse on the rest.',
    starterCode: `// 'a/b/c' -> ['a', 'b', 'c'];  'a' -> ['a'];  '' -> ['']
type Split<S extends string> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<Split<'a/b/c'>, ['a', 'b', 'c']>>,
  Expect<Equal<Split<'users/42/posts'>, ['users', '42', 'posts']>>,
  Expect<Equal<Split<'single'>, ['single']>>,
  Expect<Equal<Split<''>, ['']>>,
]
`,
    hints: [
      'Conditional type: does S contain a `/`?',
      "S extends `${infer Head}/${infer Rest}` ? ... : ...",
      'If it matches, the result is `[Head, ...Split<Rest>]`; otherwise `[S]`.',
    ],
    solution: `type Split<S extends string> =
  S extends \`\${infer Head}/\${infer Rest}\` ? [Head, ...Split<Rest>] : [S]
`,
  },
]
