import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/08-variadic-tuples/ex1',
    lessonId: 'tier3/08-variadic-tuples',
    title: 'Typed tuple Concat and Unshift',
    difficulty: 'medium',
    instructions:
      'Implement two tuple utilities:\n1. `Concat<A, B>` — produces a new tuple by appending all elements of B after all elements of A.\n2. `Unshift<T, Item>` — prepends Item to the front of tuple T.',
    starterCode: `type Concat<A extends any[], B extends any[]> = unknown
type Unshift<T extends any[], Item> = unknown
`,
    testCode: `
type _concat_cases = [
  Expect<Equal<Concat<[1, 2], [3, 4]>, [1, 2, 3, 4]>>,
  Expect<Equal<Concat<[], [string]>, [string]>>,
  Expect<Equal<Concat<[boolean], []>, [boolean]>>,
]

type _unshift_cases = [
  Expect<Equal<Unshift<[1, 2], 0>, [0, 1, 2]>>,
  Expect<Equal<Unshift<[], string>, [string]>>,
  Expect<Equal<Unshift<[number, boolean], string>, [string, number, boolean]>>,
]
`,
    hints: [
      'For Concat, spread both tuples: `[...A, ...B]`.',
      'For Unshift, put Item first, then spread T: `[Item, ...T]`.',
      'These are both one-liners using variadic spread syntax.',
    ],
    solution: `type Concat<A extends any[], B extends any[]> = [...A, ...B]
type Unshift<T extends any[], Item> = [Item, ...T]
`,
  },
  {
    id: 'tier3/08-variadic-tuples/ex2',
    lessonId: 'tier3/08-variadic-tuples',
    title: 'DropFirst and TailParameters',
    difficulty: 'hard',
    instructions:
      'Implement:\n1. `DropFirst<T>` — removes the first element of a tuple, returning the rest. Empty tuple → `never`.\n2. `TailParameters<F>` — given a function type F, returns a function type with the first parameter removed, keeping the rest and the return type.',
    starterCode: `type DropFirst<T extends any[]> = unknown

type TailParameters<F extends (...args: any[]) => any> = unknown
`,
    testCode: `
type _drop_cases = [
  Expect<Equal<DropFirst<[string, number, boolean]>, [number, boolean]>>,
  Expect<Equal<DropFirst<[string]>, []>>,
  Expect<Equal<DropFirst<never[]>, never>>,
]

// TailParameters: drop first param, keep rest and return type
type F1 = (ctx: string, id: number, label: string) => boolean
type T1 = TailParameters<F1>
// (id: number, label: string) => boolean

declare const t1: T1
const _r: boolean = t1(1, 'hello')  // ✅
`,
    hints: [
      'DropFirst: use `T extends [any, ...infer Rest] ? Rest : never`.',
      'TailParameters: use `Parameters<F> extends [any, ...infer Rest] ? (...args: Rest) => ReturnType<F> : never`.',
      'You need both `infer Rest` for the params and `ReturnType<F>` for the return.',
    ],
    solution: `type DropFirst<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never

type TailParameters<F extends (...args: any[]) => any> =
  Parameters<F> extends [any, ...infer Rest]
    ? (...args: Rest) => ReturnType<F>
    : never
`,
  },
]
