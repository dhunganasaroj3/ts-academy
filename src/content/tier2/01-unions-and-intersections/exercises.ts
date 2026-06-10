import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/01-unions-and-intersections/ex1',
    lessonId: 'tier2/01-unions-and-intersections',
    title: 'Type a nullable field',
    difficulty: 'warmup',
    instructions:
      'The `User` interface has `bio` typed as `string`, but bios can be absent (null). Fix the type so the `renderBio` function type-checks without errors.',
    starterCode: `interface User {
  id: number
  name: string
  bio: string
}

function renderBio(user: User): string {
  return user.bio ?? 'No bio yet'
}
`,
    testCode: `
type _bio = User['bio']
type _cases = [
  Expect<Equal<_bio, string | null>>,
]
const u1: User = { id: 1, name: 'A', bio: 'hello' }
const u2: User = { id: 2, name: 'B', bio: null }
`,
    hints: [
      'A field that can be absent should have a union type that includes `null`.',
      "Change `bio: string` to `bio: string | null`.",
    ],
    solution: `interface User {
  id: number
  name: string
  bio: string | null
}

function renderBio(user: User): string {
  return user.bio ?? 'No bio yet'
}
`,
  },
  {
    id: 'tier2/01-unions-and-intersections/ex2',
    lessonId: 'tier2/01-unions-and-intersections',
    title: 'Merge prop shapes with intersection',
    difficulty: 'easy',
    instructions:
      'Define `StyledButtonProps` as the intersection of `ButtonVariantProps` and `BaseButtonProps`. The resulting type must have all four properties.',
    starterCode: `interface ButtonVariantProps {
  variant: 'primary' | 'ghost' | 'danger'
  size: 'sm' | 'md' | 'lg'
}

interface BaseButtonProps {
  disabled?: boolean
  onClick: () => void
}

// Replace 'unknown' with the correct intersection type:
type StyledButtonProps = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<
    StyledButtonProps,
    ButtonVariantProps & BaseButtonProps
  >>,
]
// Must accept all four properties:
const _p: StyledButtonProps = {
  variant: 'primary',
  size: 'md',
  disabled: false,
  onClick: () => {},
}
// @ts-expect-error -- missing required onClick
const _bad: StyledButtonProps = { variant: 'ghost', size: 'sm' }
`,
    hints: [
      'The `&` operator combines two types so the result has members from both.',
      'type StyledButtonProps = ButtonVariantProps & BaseButtonProps',
    ],
    solution: `interface ButtonVariantProps {
  variant: 'primary' | 'ghost' | 'danger'
  size: 'sm' | 'md' | 'lg'
}

interface BaseButtonProps {
  disabled?: boolean
  onClick: () => void
}

type StyledButtonProps = ButtonVariantProps & BaseButtonProps
`,
  },
  {
    id: 'tier2/01-unions-and-intersections/ex3',
    lessonId: 'tier2/01-unions-and-intersections',
    title: 'Accept multiple ID formats',
    difficulty: 'easy',
    instructions:
      'Complete the `findUser` function signature so it accepts an ID as either a `string` or a `number`. The function body is provided — only fix the parameter type.',
    starterCode: `interface User { id: number; name: string }

const db: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]

// Fix the parameter type of 'id' (replace 'unknown'):
function findUser(id: unknown): User | undefined {
  if (typeof id === 'number') {
    return db.find((u) => u.id === id)
  }
  if (typeof id === 'string') {
    const parsed = parseInt(id, 10)
    return db.find((u) => u.id === parsed)
  }
  return undefined
}
`,
    testCode: `
type _param = Parameters<typeof findUser>[0]
type _cases = [
  Expect<Equal<_param, string | number>>,
]
const _byNum = findUser(1)
const _byStr = findUser('2')
type _r1 = typeof _byNum
type _r2 = typeof _byStr
type _cases2 = [
  Expect<Equal<_r1, User | undefined>>,
  Expect<Equal<_r2, User | undefined>>,
]
`,
    hints: [
      'A union type allows a value to be one of several types.',
      "Replace `unknown` with `string | number`.",
    ],
    solution: `interface User { id: number; name: string }

const db: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]

function findUser(id: string | number): User | undefined {
  if (typeof id === 'number') {
    return db.find((u) => u.id === id)
  }
  if (typeof id === 'string') {
    const parsed = parseInt(id, 10)
    return db.find((u) => u.id === parsed)
  }
  return undefined
}
`,
  },
]
