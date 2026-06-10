import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/04-mapped-types/ex1',
    lessonId: 'tier3/04-mapped-types',
    title: 'Implement Partial, Readonly, Required',
    difficulty: 'medium',
    instructions:
      'Implement the three standard mapped utility types from scratch without using the built-ins. Each should be a one-line (or close to it) mapped type.',
    starterCode: `type MyPartial<T>  = unknown
type MyReadonly<T> = unknown
type MyRequired<T> = unknown
`,
    testCode: `
type User = { id: number; name?: string; readonly email: string }

type _partial_cases = [
  Expect<Equal<MyPartial<{ a: string; b: number }>, { a?: string; b?: number }>>,
  Expect<Equal<MyPartial<{}>, {}>>,
]

type _readonly_cases = [
  Expect<Equal<MyReadonly<{ a: string; b: number }>, { readonly a: string; readonly b: number }>>,
]

type _required_cases = [
  Expect<Equal<MyRequired<{ a?: string; b?: number }>, { a: string; b: number }>>,
  Expect<Equal<MyRequired<{ a: string }>, { a: string }>>,
]
`,
    hints: [
      'All three are `{ [K in keyof T] ... }` — they only differ in the modifier.',
      'MyPartial adds `?`, MyReadonly adds `readonly`, MyRequired uses `-?`.',
      'MyPartial<T> = { [K in keyof T]?: T[K] }; MyReadonly<T> = { readonly [K in keyof T]: T[K] }; MyRequired<T> = { [K in keyof T]-?: T[K] }',
    ],
    solution: `type MyPartial<T>  = { [K in keyof T]?: T[K] }
type MyReadonly<T> = { readonly [K in keyof T]: T[K] }
type MyRequired<T> = { [K in keyof T]-?: T[K] }
`,
  },
  {
    id: 'tier3/04-mapped-types/ex2',
    lessonId: 'tier3/04-mapped-types',
    title: 'Mutable — strip all readonly',
    difficulty: 'medium',
    instructions:
      'Implement `Mutable<T>` that removes the `readonly` modifier from every property in T. This is the opposite of `Readonly<T>` and is not in the standard library.',
    starterCode: `type Mutable<T> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<Mutable<{ readonly a: string; readonly b: number }>, { a: string; b: number }>>,
  Expect<Equal<Mutable<{ a: string }>, { a: string }>>,
  Expect<Equal<Mutable<{ readonly x?: boolean }>, { x?: boolean }>>,
]
`,
    hints: [
      'Think about what `-readonly` does as a modifier prefix.',
      'Iterate over `keyof T` and apply `-readonly` to each key.',
      'type Mutable<T> = { -readonly [K in keyof T]: T[K] }',
    ],
    solution: `type Mutable<T> = { -readonly [K in keyof T]: T[K] }
`,
  },
]
