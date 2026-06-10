import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/09-const-type-params-as-const/ex1',
    lessonId: 'tier3/09-const-type-params-as-const',
    title: 'Derive a union from a const array',
    difficulty: 'medium',
    instructions:
      'Given the `PERMISSIONS` array below (already declared with `as const`), write the `Permission` type so it is the union of all elements in the array. Then write `AdminPermission` as the subset of permissions that include the word `"admin"` (use a conditional type or template literal filter).\n\nDo not hardcode the union — derive it from the array.',
    starterCode: `const PERMISSIONS = [
  'read:post',
  'write:post',
  'delete:post',
  'read:admin',
  'write:admin',
] as const

// Derive from PERMISSIONS — do not write the union manually
type Permission = unknown

// Subset of permissions that contain "admin"
type AdminPermission = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<Permission, 'read:post' | 'write:post' | 'delete:post' | 'read:admin' | 'write:admin'>>,
  Expect<Equal<AdminPermission, 'read:admin' | 'write:admin'>>,
]

const _ok: Permission = 'write:post'
`,
    hints: [
      'Use `typeof PERMISSIONS[number]` to derive the union.',
      'For `AdminPermission`, filter `Permission` with a conditional type: `Permission extends `${string}admin${string}` ? ...`.',
      'AdminPermission: `type AdminPermission = Permission extends `${string}admin${string}` ? Permission : never`',
    ],
    solution: `const PERMISSIONS = [
  'read:post',
  'write:post',
  'delete:post',
  'read:admin',
  'write:admin',
] as const

type Permission = typeof PERMISSIONS[number]

type AdminPermission = Permission extends \`\${string}admin\${string}\` ? Permission : never
`,
  },
  {
    id: 'tier3/09-const-type-params-as-const/ex2',
    lessonId: 'tier3/09-const-type-params-as-const',
    title: 'Narrowing generic function with const type param',
    difficulty: 'medium',
    instructions:
      'Implement `makeRoute<const T extends string>(path: T): { path: T }` so callers get the literal path type back without needing `as const`. Then implement `makeRoutes<const T extends readonly string[]>(paths: T)` that returns an object `{ paths: T }` — again without requiring `as const` at the call site.',
    starterCode: `// Implement both using <const T> so literals are preserved
function makeRoute<T extends string>(path: T): { path: T } {
  return { path }
}

function makeRoutes<T extends readonly string[]>(paths: T): { paths: T } {
  return { paths }
}
`,
    testCode: `
const r1 = makeRoute('/home')
const r2 = makeRoutes(['/home', '/about', '/contact'])

type _cases = [
  // r1.path should be the literal '/home', not widened to string
  Expect<Equal<typeof r1.path, '/home'>>,
  // r2.paths should be the narrow tuple, not string[]
  Expect<Equal<typeof r2.paths, readonly ['/home', '/about', '/contact']>>,
]
`,
    hints: [
      'The starter code has regular `<T>`. Change it to `<const T>` on both functions.',
      'With `<const T extends string>`, calling `makeRoute(\'/home\')` infers T as `\'/home\'` (literal).',
      'With `<const T extends readonly string[]>`, the array is inferred as a readonly tuple.',
    ],
    solution: `function makeRoute<const T extends string>(path: T): { path: T } {
  return { path }
}

function makeRoutes<const T extends readonly string[]>(paths: T): { paths: T } {
  return { paths }
}
`,
  },
]
