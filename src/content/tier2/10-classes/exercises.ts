import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/10-classes/ex1',
    lessonId: 'tier2/10-classes',
    title: 'Use the constructor shorthand',
    difficulty: 'warmup',
    instructions:
      'Rewrite the verbose `Product` class to use the constructor shorthand. Keep `id` and `price` readonly; keep `name` mutable. The test checks the field types.',
    starterCode: `class Product {
  id: number
  name: string
  price: number

  constructor(id: number, name: string, price: number) {
    this.id = id
    this.name = name
    this.price = price
  }

  label(): string {
    return \`\${this.name} — $\${this.price}\`
  }
}
`,
    testCode: `
const p = new Product(1, 'Widget', 9.99)
type _id    = typeof p.id    // should be number
type _name  = typeof p.name  // should be string
type _price = typeof p.price // should be number

// id and price must be readonly
// @ts-expect-error -- id is readonly
p.id = 2
// @ts-expect-error -- price is readonly
p.price = 0

// name is mutable
p.name = 'Gadget'

type _cases = [
  Expect<Equal<typeof p.id, number>>,
  Expect<Equal<typeof p.name, string>>,
  Expect<Equal<typeof p.price, number>>,
]
console.log(p.label())
`,
    hints: [
      'Use `public readonly id: number` directly in the constructor parameter list.',
      '`readonly` parameters become readonly fields. Omit `readonly` for mutable fields.',
      `class Product {
  constructor(
    public readonly id: number,
    public name: string,
    public readonly price: number,
  ) {}
  label(): string { return \`\${this.name} — $\${this.price}\` }
}`,
    ],
    solution: `class Product {
  constructor(
    public readonly id: number,
    public name: string,
    public readonly price: number,
  ) {}

  label(): string {
    return \`\${this.name} — $\${this.price}\`
  }
}
`,
  },
  {
    id: 'tier2/10-classes/ex2',
    lessonId: 'tier2/10-classes',
    title: 'Implement an interface with a class',
    difficulty: 'easy',
    instructions:
      'The `Cache<T>` interface is defined. Implement it as `InMemoryCache<T>` using a `Map` internally. The cache should store and retrieve values by string key, and report whether a key is stored.',
    starterCode: `interface Cache<T> {
  set(key: string, value: T): void
  get(key: string): T | undefined
  has(key: string): boolean
}

// Implement Cache<T> here
class InMemoryCache<T> {
  // Your implementation
}
`,
    testCode: `
// Must satisfy Cache<T>
const cache: Cache<number> = new InMemoryCache<number>()

cache.set('a', 1)
cache.set('b', 2)

type _cases = [
  Expect<Equal<ReturnType<typeof cache.get>, number | undefined>>,
  Expect<Equal<ReturnType<typeof cache.has>, boolean>>,
]

console.log(cache.get('a'))   // 1
console.log(cache.has('b'))   // true
console.log(cache.has('c'))   // false
`,
    hints: [
      'Add `implements Cache<T>` to the class declaration.',
      'Use `private store = new Map<string, T>()` as the backing store.',
      `class InMemoryCache<T> implements Cache<T> {
  private store = new Map<string, T>()
  set(key: string, value: T): void { this.store.set(key, value) }
  get(key: string): T | undefined { return this.store.get(key) }
  has(key: string): boolean { return this.store.has(key) }
}`,
    ],
    solution: `interface Cache<T> {
  set(key: string, value: T): void
  get(key: string): T | undefined
  has(key: string): boolean
}

class InMemoryCache<T> implements Cache<T> {
  private store = new Map<string, T>()

  set(key: string, value: T): void {
    this.store.set(key, value)
  }

  get(key: string): T | undefined {
    return this.store.get(key)
  }

  has(key: string): boolean {
    return this.store.has(key)
  }
}
`,
  },
]
