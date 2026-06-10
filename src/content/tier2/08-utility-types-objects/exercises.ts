import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/08-utility-types-objects/ex1',
    lessonId: 'tier2/08-utility-types-objects',
    title: 'Build a PATCH payload type',
    difficulty: 'easy',
    instructions:
      'Use a utility type to create `UserPatch` — a version of `User` where every field is optional, suitable for a REST PATCH body.',
    starterCode: `interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'viewer'
}

// Replace 'unknown' with the right utility type application
type UserPatch = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<UserPatch, { id?: number; name?: string; email?: string; role?: 'admin' | 'viewer' }>>,
]
const patch1: UserPatch = { name: 'Alice' }
const patch2: UserPatch = {}
const patch3: UserPatch = { id: 1, role: 'admin' }
console.log(patch1, patch2, patch3)
`,
    hints: [
      '`Partial<T>` makes every property optional.',
      'Apply `Partial` to the `User` interface.',
      'type UserPatch = Partial<User>',
    ],
    solution: `interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'viewer'
}

type UserPatch = Partial<User>
`,
  },
  {
    id: 'tier2/08-utility-types-objects/ex2',
    lessonId: 'tier2/08-utility-types-objects',
    title: 'Strip sensitive fields for the API response',
    difficulty: 'easy',
    instructions:
      "Create `PublicUser` by removing `passwordHash` and `refreshToken` from `User`. Then create `ProfileFields` that keeps only `name` and `avatarUrl`. Use `Omit` and `Pick`.",
    starterCode: `interface User {
  id: number
  name: string
  email: string
  avatarUrl: string
  passwordHash: string
  refreshToken: string
}

// Use Omit to remove sensitive fields
type PublicUser = unknown

// Use Pick to select only profile fields
type ProfileFields = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<PublicUser, { id: number; name: string; email: string; avatarUrl: string }>>,
  Expect<Equal<ProfileFields, { name: string; avatarUrl: string }>>,
]
const pub: PublicUser = { id: 1, name: 'Alice', email: 'a@b.com', avatarUrl: '' }
const prof: ProfileFields = { name: 'Alice', avatarUrl: '' }
console.log(pub, prof)
`,
    hints: [
      "`Omit<T, 'key1' | 'key2'>` removes the listed keys.",
      "`Pick<T, 'key1' | 'key2'>` keeps only the listed keys.",
      "type PublicUser = Omit<User, 'passwordHash' | 'refreshToken'>\ntype ProfileFields = Pick<User, 'name' | 'avatarUrl'>",
    ],
    solution: `interface User {
  id: number
  name: string
  email: string
  avatarUrl: string
  passwordHash: string
  refreshToken: string
}

type PublicUser = Omit<User, 'passwordHash' | 'refreshToken'>

type ProfileFields = Pick<User, 'name' | 'avatarUrl'>
`,
  },
  {
    id: 'tier2/08-utility-types-objects/ex3',
    lessonId: 'tier2/08-utility-types-objects',
    title: 'Typed permission map with Record',
    difficulty: 'medium',
    instructions:
      "Build a `PermissionMap` type using `Record` that maps each `AppRole` to an array of `Action` strings. Then declare a constant that satisfies the type — every role must be present.",
    starterCode: `type AppRole = 'admin' | 'editor' | 'viewer'
type Action = 'create' | 'read' | 'update' | 'delete'

// Replace 'unknown' — every AppRole must map to an Action array
type PermissionMap = unknown

// Declare the actual permission table (all three roles required)
const PERMISSIONS: PermissionMap = {
  admin: ['create', 'read', 'update', 'delete'],
  editor: ['create', 'read', 'update'],
  // viewer is missing — fix this!
}

console.log(PERMISSIONS)
`,
    testCode: `
type _cases = [
  Expect<Equal<PermissionMap, Record<AppRole, Action[]>>>,
]
// All three roles must be present — missing one is a TS error
const _full: PermissionMap = {
  admin: ['create', 'read', 'update', 'delete'],
  editor: ['create', 'read'],
  viewer: ['read'],
}
`,
    hints: [
      '`Record<Keys, Value>` maps each key in `Keys` to the `Value` type.',
      'The keys are `AppRole` and the values are `Action[]`.',
      "type PermissionMap = Record<AppRole, Action[]>\n// Then add viewer: ['read'] to PERMISSIONS.",
    ],
    solution: `type AppRole = 'admin' | 'editor' | 'viewer'
type Action = 'create' | 'read' | 'update' | 'delete'

type PermissionMap = Record<AppRole, Action[]>

const PERMISSIONS: PermissionMap = {
  admin: ['create', 'read', 'update', 'delete'],
  editor: ['create', 'read', 'update'],
  viewer: ['read'],
}

console.log(PERMISSIONS)
`,
  },
]
