import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/06-generics-constraints-defaults/ex1',
    lessonId: 'tier2/06-generics-constraints-defaults',
    title: 'Implement getProp with keyof constraint',
    difficulty: 'medium',
    instructions:
      'Implement `getProp` so it accepts an object and one of its known keys, and returns the property value with the correct type. Use `K extends keyof T` and `T[K]` as the return type. No `any`, no type assertions.',
    starterCode: `// Implement getProp:
function getProp(obj: object, key: string): unknown {
  return (obj as Record<string, unknown>)[key]
}
`,
    testCode: `
const user = { id: 1, name: 'Alice', active: true }
const post = { id: 'p1', title: 'Hello', views: 42 }

const _id     = getProp(user, 'id')
const _name   = getProp(user, 'name')
const _title  = getProp(post, 'title')
const _views  = getProp(post, 'views')

type _cases = [
  Expect<Equal<typeof _id,    number>>,
  Expect<Equal<typeof _name,  string>>,
  Expect<Equal<typeof _title, string>>,
  Expect<Equal<typeof _views, number>>,
]

// @ts-expect-error -- 'email' is not a key of user
getProp(user, 'email')
`,
    hints: [
      'Add two type parameters: `T extends object` and `K extends keyof T`.',
      'The return type should be `T[K]` — indexed access gives the property type.',
      'function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K]',
    ],
    solution: `function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
`,
  },
  {
    id: 'tier2/06-generics-constraints-defaults/ex2',
    lessonId: 'tier2/06-generics-constraints-defaults',
    title: 'Implement typed pick',
    difficulty: 'medium',
    instructions:
      'Implement `pick` so it accepts an object and an array of its keys, and returns a new object containing only those properties with correct types. The return type must be `Pick<T, K>`. No `any` in the function signature.',
    starterCode: `function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  // Implement the body:
  return {} as Pick<T, K>
}
`,
    testCode: `
const product = {
  id: 'p1',
  name: 'Widget',
  price: 9.99,
  category: 'tools',
  inStock: true,
}

const summary = pick(product, ['name', 'price'])
const idOnly  = pick(product, ['id'])

type _cases = [
  Expect<Equal<typeof summary, { name: string; price: number }>>,
  Expect<Equal<typeof idOnly,  { id: string }>>,
]

// Must have the correct values at runtime:
const _name: string = summary.name
const _price: number = summary.price

// @ts-expect-error -- 'inStock' was not picked
const _stock = summary.inStock

// @ts-expect-error -- 'nonexistent' is not a key
pick(product, ['nonexistent'])
`,
    hints: [
      'The signature is already correct. Focus on the implementation.',
      'Use a `for...of` loop over `keys` and copy each property to a result object.',
      'Cast the result accumulator with `{} as Pick<T, K>` to satisfy the return type.',
    ],
    solution: `function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) {
    result[key] = obj[key]
  }
  return result
}
`,
  },
]
