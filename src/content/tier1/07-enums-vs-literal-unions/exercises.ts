import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/07-enums-vs-literal-unions/ex1',
    lessonId: 'tier1/07-enums-vs-literal-unions',
    title: 'Replace an enum with a literal union',
    difficulty: 'easy',
    instructions:
      'Rewrite `UserStatus` from an enum to a literal union type. Keep the same three values: `\'active\'`, `\'inactive\'`, and `\'banned\'`. Update `describeStatus` to work with the new type. Do not use an enum anywhere.',
    starterCode: `enum UserStatus {
  Active   = 'active',
  Inactive = 'inactive',
  Banned   = 'banned',
}

function describeStatus(s: UserStatus): string {
  switch (s) {
    case UserStatus.Active:   return 'Good standing'
    case UserStatus.Inactive: return 'Dormant account'
    case UserStatus.Banned:   return 'Restricted'
  }
}
`,
    testCode: `
type _cases = [
  Expect<Equal<UserStatus, 'active' | 'inactive' | 'banned'>>,
]
const _d: string = describeStatus('active')
const _e: string = describeStatus('banned')
`,
    hints: [
      'Replace `enum UserStatus { ... }` with `type UserStatus = ...`.',
      'Inside the switch, compare against the string literals directly instead of `UserStatus.Active` etc.',
      "type UserStatus = 'active' | 'inactive' | 'banned'",
    ],
    solution: `type UserStatus = 'active' | 'inactive' | 'banned'

function describeStatus(s: UserStatus): string {
  switch (s) {
    case 'active':   return 'Good standing'
    case 'inactive': return 'Dormant account'
    case 'banned':   return 'Restricted'
  }
}
`,
  },
  {
    id: 'tier1/07-enums-vs-literal-unions/ex2',
    lessonId: 'tier1/07-enums-vs-literal-unions',
    title: 'as const role object',
    difficulty: 'easy',
    instructions:
      'Create a `ROLE` constant object with keys `Admin`, `Editor`, `Viewer` mapped to the lowercase string values `\'admin\'`, `\'editor\'`, `\'viewer\'`. Then derive a `Role` type from it using `typeof ROLE[keyof typeof ROLE]`.',
    starterCode: `// 1. Define ROLE as an as const object:
const ROLE = {
  Admin:  'admin',
  Editor: 'editor',
  Viewer: 'viewer',
}

// 2. Derive the Role union type:
type Role = string
`,
    testCode: `
type _cases = [
  Expect<Equal<Role, 'admin' | 'editor' | 'viewer'>>,
]
const r1: Role = ROLE.Admin
const r2: Role = 'viewer'
// @ts-expect-error -- 'superuser' is not a valid Role
const _bad: Role = 'superuser'
`,
    hints: [
      'Add `as const` after the closing `}` of the ROLE object.',
      '`typeof ROLE[keyof typeof ROLE]` extracts the value types from the const object.',
      'type Role = typeof ROLE[keyof typeof ROLE]',
    ],
    solution: `const ROLE = {
  Admin:  'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const

type Role = typeof ROLE[keyof typeof ROLE]
`,
  },
]
