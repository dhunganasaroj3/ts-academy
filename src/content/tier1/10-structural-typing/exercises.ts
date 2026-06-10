import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/10-structural-typing/ex1',
    lessonId: 'tier1/10-structural-typing',
    title: 'Spot the excess property error',
    difficulty: 'warmup',
    instructions:
      'The call to `displayUser` currently has an excess property check error because the object literal has an unknown property. Fix it by passing the object through an intermediate variable instead of as a fresh literal.',
    starterCode: `interface User { id: number; name: string }

function displayUser(user: User): string {
  return \`\${user.id}: \${user.name}\`
}

// This causes an excess property check error — fix it without removing 'role':
const result = displayUser({ id: 1, name: 'Alice', role: 'admin' })
`,
    testCode: `
type _ret = typeof result
type _cases = [
  Expect<Equal<_ret, string>>,
]
`,
    hints: [
      'Instead of passing the object literal directly, assign it to a variable first.',
      'const userData = { id: 1, name: "Alice", role: "admin" }; displayUser(userData)',
      'When you pass through a variable, TypeScript does a structural check only (no excess property check).',
    ],
    solution: `interface User { id: number; name: string }

function displayUser(user: User): string {
  return \`\${user.id}: \${user.name}\`
}

const userData = { id: 1, name: 'Alice', role: 'admin' }
const result = displayUser(userData)
`,
  },
  {
    id: 'tier1/10-structural-typing/ex2',
    lessonId: 'tier1/10-structural-typing',
    title: 'Structural compatibility check',
    difficulty: 'easy',
    instructions:
      'Define `Printable` as an interface with a single `toString(): string` method. Then verify that both `NumberBox` and `StringBox` are assignable to it (they should be, structurally). Write a `printAll` function that accepts `Printable[]` and returns a `string[]` of `.toString()` results.',
    starterCode: `interface Printable {
  // TODO: add toString(): string
}

class NumberBox {
  constructor(public value: number) {}
  toString(): string { return String(this.value) }
}

class StringBox {
  constructor(public value: string) {}
  toString(): string { return this.value }
}

function printAll(items: Printable[]): string[] {
  // TODO: implement
  return []
}
`,
    testCode: `
const boxes: Printable[] = [new NumberBox(42), new StringBox('hello')]
const results = printAll(boxes)
type _cases = [
  Expect<Equal<typeof results, string[]>>,
]
const _nb: Printable = new NumberBox(1)
const _sb: Printable = new StringBox('x')
`,
    hints: [
      'Add `toString(): string` to the `Printable` interface body.',
      'Both classes already implement `toString`, so they satisfy `Printable` structurally.',
      'Inside `printAll`, use `items.map(item => item.toString())`.',
    ],
    solution: `interface Printable {
  toString(): string
}

class NumberBox {
  constructor(public value: number) {}
  toString(): string { return String(this.value) }
}

class StringBox {
  constructor(public value: string) {}
  toString(): string { return this.value }
}

function printAll(items: Printable[]): string[] {
  return items.map(item => item.toString())
}
`,
  },
]
