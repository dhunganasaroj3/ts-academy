import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/02-distributive-conditionals/ex1',
    lessonId: 'tier3/02-distributive-conditionals',
    title: 'Implement Exclude from scratch',
    difficulty: 'medium',
    instructions:
      'Implement `MyExclude<T, U>` without using the built-in `Exclude`. It should remove from union T all members that are assignable to U.',
    starterCode: `// Implement without using the built-in Exclude<T, U>
type MyExclude<T, U> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<MyExclude<'a' | 'b' | 'c', 'b'>, 'a' | 'c'>>,
  Expect<Equal<MyExclude<string | number | boolean, boolean>, string | number>>,
  Expect<Equal<MyExclude<'x' | 'y', 'x' | 'y'>, never>>,
  Expect<Equal<MyExclude<'a' | 'b', never>, 'a' | 'b'>>,
]
`,
    hints: [
      'A distributive conditional maps each union member through a function.',
      'If the member is assignable to U, return `never`; otherwise return the member itself.',
      'type MyExclude<T, U> = T extends U ? never : T',
    ],
    solution: `type MyExclude<T, U> = T extends U ? never : T
`,
  },
  {
    id: 'tier3/02-distributive-conditionals/ex2',
    lessonId: 'tier3/02-distributive-conditionals',
    title: 'IsNever and DistributeMap',
    difficulty: 'hard',
    instructions:
      'Implement two types:\n1. `IsNever<T>` — evaluates to `true` if T is exactly `never`, `false` otherwise. Must not be distributive.\n2. `DistributeMap<T extends string>` — maps each string union member to `{ kind: T }`. For example `DistributeMap<\'a\' | \'b\'>` should give `{ kind: \'a\' } | { kind: \'b\' }`.',
    starterCode: `// 1. Non-distributive never check
type IsNever<T> = unknown

// 2. Map each union member to an object
type DistributeMap<T extends string> = unknown
`,
    testCode: `
type _never_cases = [
  Expect<Equal<IsNever<never>, true>>,
  Expect<Equal<IsNever<string>, false>>,
  Expect<Equal<IsNever<string | never>, false>>,
  Expect<Equal<IsNever<0>, false>>,
]

type _dist_cases = [
  Expect<Equal<DistributeMap<'a' | 'b'>, { kind: 'a' } | { kind: 'b' }>>,
  Expect<Equal<DistributeMap<'x'>, { kind: 'x' }>>,
]
`,
    hints: [
      'For `IsNever<T>`, bare `T extends never` distributes and always returns `never` — use a tuple to prevent that.',
      '`[T] extends [never] ? true : false` evaluates the whole type at once.',
      'For `DistributeMap`, use a distributive conditional where T is naked: `T extends any ? { kind: T } : never`.',
    ],
    solution: `type IsNever<T> = [T] extends [never] ? true : false

type DistributeMap<T extends string> = T extends any ? { kind: T } : never
`,
  },
]
