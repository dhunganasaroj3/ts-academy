import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/05-key-remapping/ex1',
    lessonId: 'tier3/05-key-remapping',
    title: 'PickByValue',
    difficulty: 'medium',
    instructions:
      'Implement `PickByValue<T, V>` that keeps only the properties of T whose value type is assignable to V. For example, `PickByValue<{ a: string; b: number; c: string }, string>` should give `{ a: string; c: string }`. Use the `as` clause to filter keys.',
    starterCode: `type PickByValue<T, V> = unknown
`,
    testCode: `
type M = { id: number; name: string; active: boolean; score: number }

type _cases = [
  Expect<Equal<PickByValue<M, string>, { name: string }>>,
  Expect<Equal<PickByValue<M, number>, { id: number; score: number }>>,
  Expect<Equal<PickByValue<M, boolean>, { active: boolean }>>,
  Expect<Equal<PickByValue<M, string | number>, { id: number; name: string; score: number }>>,
  Expect<Equal<PickByValue<M, symbol>, {}>>,
]
`,
    hints: [
      'Use a mapped type with an `as` clause: `[K in keyof T as ...]`.',
      'In the `as` clause, check if `T[K] extends V` — if not, return `never` to drop the key.',
      'type PickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] }',
    ],
    solution: `type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K]
}
`,
  },
  {
    id: 'tier3/05-key-remapping/ex2',
    lessonId: 'tier3/05-key-remapping',
    title: 'Generate setter method types',
    difficulty: 'hard',
    instructions:
      'Implement `Setters<T>` that, given an object type T, produces an object whose keys are `set${Capitalize<K>}` for each key K, and whose values are functions that accept the corresponding value type and return `void`.\n\nFor example, `Setters<{ name: string; age: number }>` should give `{ setName: (v: string) => void; setAge: (v: number) => void }`.',
    starterCode: `type Setters<T> = unknown
`,
    testCode: `
type Model = { name: string; age: number; active: boolean }
type S = Setters<Model>

type _cases = [
  Expect<Equal<S, { setName: (v: string) => void; setAge: (v: number) => void; setActive: (v: boolean) => void }>>,
]

// Also verify at value level that the shape is right:
declare const setters: Setters<{ x: number }>
const _fn: (v: number) => void = setters.setX
`,
    hints: [
      'Use an `as` clause with a template literal: `[K in keyof T as `set${Capitalize<string & K>}`]`.',
      'The value type for each key should be a function taking `T[K]` and returning `void`.',
      'type Setters<T> = { [K in keyof T as `set${Capitalize<string & K>}`]: (v: T[K]) => void }',
    ],
    solution: `type Setters<T> = {
  [K in keyof T as \`set\${Capitalize<string & K>}\`]: (v: T[K]) => void
}
`,
  },
]
