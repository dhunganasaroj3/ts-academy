import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/04-type-guards-and-assertion-functions/ex1',
    lessonId: 'tier2/04-type-guards-and-assertion-functions',
    title: 'Write a type guard for unknown API data',
    difficulty: 'easy',
    instructions:
      'Implement `isApiProduct` as a user-defined type guard that validates that an `unknown` value conforms to the `ApiProduct` interface. The guard must check every required field.',
    starterCode: `interface ApiProduct {
  id: number
  name: string
  price: number
  inStock: boolean
}

// Implement this type guard:
function isApiProduct(value: unknown): value is ApiProduct {
  return false  // replace with real checks
}
`,
    testCode: `
const _valid: unknown = { id: 1, name: 'Widget', price: 9.99, inStock: true }
const _missing: unknown = { id: 2, name: 'Gadget', price: 4.99 }
const _wrong: unknown = { id: 'x', name: 'Bad', price: 1.0, inStock: false }
const _null: unknown = null

// Must return true for valid shape:
const _t1: true = isApiProduct(_valid) as true
// Must return false for invalid shapes:
if (isApiProduct(_valid)) {
  type _cases = [
    Expect<Equal<typeof _valid, ApiProduct>>,
  ]
  const _id: number = _valid.id
  const _name: string = _valid.name
  const _price: number = _valid.price
  const _stock: boolean = _valid.inStock
}
// @ts-expect-error -- outside guard, _valid is still unknown
const _bad: ApiProduct = _valid
`,
    hints: [
      'Check `typeof value === "object"` and `value !== null` first.',
      'Cast to `Record<string, unknown>` after the object check to access properties.',
      'Check each field: `typeof v.id === "number"`, `typeof v.name === "string"`, etc.',
    ],
    solution: `interface ApiProduct {
  id: number
  name: string
  price: number
  inStock: boolean
}

function isApiProduct(value: unknown): value is ApiProduct {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.id === 'number' &&
    typeof v.name === 'string' &&
    typeof v.price === 'number' &&
    typeof v.inStock === 'boolean'
  )
}
`,
  },
  {
    id: 'tier2/04-type-guards-and-assertion-functions/ex2',
    lessonId: 'tier2/04-type-guards-and-assertion-functions',
    title: 'Filter with a type guard',
    difficulty: 'easy',
    instructions:
      'Use the `isAdmin` type guard with `.filter()` so that `getAdmins` returns `AdminUser[]` — not `User[]`. Do not use type assertions (`as`).',
    starterCode: `interface AdminUser  { role: 'admin'; permissions: string[] }
interface RegularUser { role: 'user';  email: string }
type User = AdminUser | RegularUser

function isAdmin(u: User): u is AdminUser {
  return u.role === 'admin'
}

function getAdmins(users: User[]): AdminUser[] {
  // Currently the return type is User[] — fix this without using 'as':
  return users.filter(u => u.role === 'admin')
}
`,
    testCode: `
const users: User[] = [
  { role: 'admin', permissions: ['edit'] },
  { role: 'user', email: 'alice@example.com' },
  { role: 'admin', permissions: ['delete'] },
]

const admins = getAdmins(users)
type _cases = [
  Expect<Equal<typeof admins, AdminUser[]>>,
]
// Must be able to access permissions without narrowing:
const _perms: string[] = admins[0].permissions
`,
    hints: [
      'Pass the `isAdmin` function directly to `.filter()` as the predicate.',
      '`users.filter(isAdmin)` — TypeScript will use the `u is AdminUser` annotation to type the result.',
    ],
    solution: `interface AdminUser  { role: 'admin'; permissions: string[] }
interface RegularUser { role: 'user';  email: string }
type User = AdminUser | RegularUser

function isAdmin(u: User): u is AdminUser {
  return u.role === 'admin'
}

function getAdmins(users: User[]): AdminUser[] {
  return users.filter(isAdmin)
}
`,
  },
]
