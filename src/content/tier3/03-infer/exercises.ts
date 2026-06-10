import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/03-infer/ex1',
    lessonId: 'tier3/03-infer',
    title: 'Implement MyReturnType',
    difficulty: 'medium',
    instructions:
      'Implement `MyReturnType<T>` without using the built-in `ReturnType`. It should extract the return type of a function type T. If T is not a function, return `never`.',
    starterCode: `// Implement without using the built-in ReturnType<T>
type MyReturnType<T> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<MyReturnType<() => string>, string>>,
  Expect<Equal<MyReturnType<(a: number) => boolean[]>, boolean[]>>,
  Expect<Equal<MyReturnType<() => void>, void>>,
  Expect<Equal<MyReturnType<string>, never>>,
]
`,
    hints: [
      'Use a conditional type: does T match a function shape?',
      'The function pattern is `(...args: any[]) => infer R`.',
      'type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never',
    ],
    solution: `type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never
`,
  },
  {
    id: 'tier3/03-infer/ex2',
    lessonId: 'tier3/03-infer',
    title: 'Implement MyAwaited',
    difficulty: 'hard',
    instructions:
      'Implement `MyAwaited<T>` that recursively unwraps a Promise type. `MyAwaited<Promise<Promise<string>>>` should give `string`. Non-Promise types should be returned as-is. Do not use the built-in `Awaited`.',
    starterCode: `// Recursively unwrap Promise<T> → T. Without using built-in Awaited.
type MyAwaited<T> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<MyAwaited<Promise<string>>, string>>,
  Expect<Equal<MyAwaited<Promise<Promise<number>>>, number>>,
  Expect<Equal<MyAwaited<Promise<Promise<Promise<boolean>>>>, boolean>>,
  Expect<Equal<MyAwaited<string>, string>>,
  Expect<Equal<MyAwaited<number>, number>>,
]
`,
    hints: [
      'Use `T extends Promise<infer V>` to check if T is a Promise.',
      'If it matches, recurse: `MyAwaited<V>` — in case V is also a Promise.',
      'If it does not match, return T as-is.',
    ],
    solution: `type MyAwaited<T> = T extends Promise<infer V> ? MyAwaited<V> : T
`,
  },
]
