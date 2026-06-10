import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/07-recursive-types/ex1',
    lessonId: 'tier3/07-recursive-types',
    title: 'Implement DeepReadonly',
    difficulty: 'hard',
    instructions:
      'Implement `DeepReadonly<T>` that recursively makes all properties of an object type (and nested objects) `readonly`. Arrays should become `ReadonlyArray`. Primitive types should pass through unchanged.',
    starterCode: `type DeepReadonly<T> = unknown
`,
    testCode: `
type Nested = {
  a: string
  b: { c: number; d: { e: boolean } }
  f: string[]
}

type _cases = [
  Expect<Equal<DeepReadonly<string>, string>>,
  Expect<Equal<DeepReadonly<number>, number>>,
  Expect<Equal<DeepReadonly<{ a: string }>, { readonly a: string }>>,
  Expect<Equal<
    DeepReadonly<{ a: string; b: { c: number } }>,
    { readonly a: string; readonly b: { readonly c: number } }
  >>,
]

// Verify arrays become ReadonlyArray
type FrozenNested = DeepReadonly<Nested>
declare const fn: FrozenNested
// The following should produce errors (readonly violations)
// fn.a = 'x'       // ❌
// fn.b.c = 1       // ❌
// fn.b.d.e = true  // ❌
`,
    hints: [
      'Check if T is an array first (before the object check, since arrays are objects).',
      'For arrays: `T extends (infer E)[] ? ReadonlyArray<DeepReadonly<E>> : ...`',
      'For objects: `{ readonly [K in keyof T]: DeepReadonly<T[K]> }`. For primitives: return T.',
    ],
    solution: `type DeepReadonly<T> =
  T extends (infer E)[]
    ? ReadonlyArray<DeepReadonly<E>>
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T
`,
  },
  {
    id: 'tier3/07-recursive-types/ex2',
    lessonId: 'tier3/07-recursive-types',
    title: 'Reverse a tuple type',
    difficulty: 'hard',
    instructions:
      'Implement `Reverse<T>` that reverses a tuple type. `Reverse<[1, 2, 3]>` should give `[3, 2, 1]`. An empty tuple should give an empty tuple.',
    starterCode: `type Reverse<T extends any[]> = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<Reverse<[1, 2, 3]>, [3, 2, 1]>>,
  Expect<Equal<Reverse<['a', 'b']>, ['b', 'a']>>,
  Expect<Equal<Reverse<[string]>, [string]>>,
  Expect<Equal<Reverse<[]>, []>>,
  Expect<Equal<Reverse<[boolean, number, string]>, [string, number, boolean]>>,
]
`,
    hints: [
      'Use variadic tuple destructuring: `T extends [infer First, ...infer Rest]`.',
      'If T matches, the result is `[...Reverse<Rest>, First]` — put the head at the end.',
      'The base case: an empty tuple does not match `[infer F, ...infer R]`, return `[]`.',
    ],
    solution: `type Reverse<T extends any[]> =
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First]
    : []
`,
  },
]
