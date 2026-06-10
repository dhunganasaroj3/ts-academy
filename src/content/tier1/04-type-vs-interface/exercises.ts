import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/04-type-vs-interface/ex1',
    lessonId: 'tier1/04-type-vs-interface',
    title: 'Choose the right keyword',
    difficulty: 'warmup',
    instructions:
      'Replace each `TODO` with either `interface` or `type`. `UserShape` must support declaration merging (so it can be augmented later). `Status` is a union of three strings. `AdminUser` extends `UserShape` with an extra `role` field.',
    starterCode: `// TODO: use the right keyword for each

TODO UserShape {
  id: number
  name: string
}

TODO Status = 'active' | 'inactive' | 'banned'

TODO AdminUser extends UserShape {
  role: 'admin'
}
`,
    testCode: `
// Declaration merging must work:
interface UserShape {
  createdAt: Date
}

type _cases = [
  Expect<Equal<Status, 'active' | 'inactive' | 'banned'>>,
]

const u: AdminUser = { id: 1, name: 'Sam', role: 'admin', createdAt: new Date() }
const s: Status = 'active'
`,
    hints: [
      '`interface` supports declaration merging and `extends`. `type` supports unions.',
      '`Status` is a union, so it must be a `type`. `UserShape` and `AdminUser` are object shapes that benefit from `interface`.',
      'Use `interface UserShape`, `type Status`, and `interface AdminUser extends UserShape`.',
    ],
    solution: `interface UserShape {
  id: number
  name: string
}

type Status = 'active' | 'inactive' | 'banned'

interface AdminUser extends UserShape {
  role: 'admin'
}
`,
  },
  {
    id: 'tier1/04-type-vs-interface/ex2',
    lessonId: 'tier1/04-type-vs-interface',
    title: 'Intersect two shapes',
    difficulty: 'easy',
    instructions:
      'Define `FullPost` as an intersection of `BasePost` and `AuthorInfo` using a `type` alias. The result must have all four properties.',
    starterCode: `interface BasePost {
  id: number
  title: string
}

interface AuthorInfo {
  authorId: number
  authorName: string
}

// Define FullPost as an intersection of both:
type FullPost = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<FullPost, BasePost & AuthorInfo>>,
]

const p: FullPost = {
  id: 1,
  title: 'Hello TS',
  authorId: 42,
  authorName: 'Priya',
}
`,
    hints: [
      'Use the `&` operator between two types to create an intersection.',
      'type FullPost = BasePost & AuthorInfo',
    ],
    solution: `interface BasePost {
  id: number
  title: string
}

interface AuthorInfo {
  authorId: number
  authorName: string
}

type FullPost = BasePost & AuthorInfo
`,
  },
]
