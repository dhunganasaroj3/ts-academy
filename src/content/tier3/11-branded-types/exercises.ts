import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/11-branded-types/ex1',
    lessonId: 'tier3/11-branded-types',
    title: 'Brand a UserId and ProductId',
    difficulty: 'medium',
    instructions:
      'Create a `Brand<T, B>` helper, then use it to define `UserId` and `ProductId` as branded strings. Write constructor functions `makeUserId` and `makeProductId`. The test verifies that a `UserId` cannot be passed where a `ProductId` is expected.',
    starterCode: `// 1. Generic Brand helper
type Brand<T, B extends string> = unknown

// 2. Branded ID types
type UserId    = unknown
type ProductId = unknown

// 3. Constructor functions (the only place where you cast)
function makeUserId(s: string): UserId {
  return s as unknown  // fix this
}

function makeProductId(s: string): ProductId {
  return s as unknown  // fix this
}

// 4. Functions that require branded IDs
declare function fetchUser(id: UserId): void
declare function fetchProduct(id: ProductId): void
`,
    testCode: `
const uid = makeUserId('u-1')
const pid = makeProductId('p-1')

fetchUser(uid)      // ✅
fetchProduct(pid)   // ✅

// @ts-expect-error -- ProductId must not be accepted as UserId
fetchUser(pid)

// @ts-expect-error -- raw string must not be accepted as UserId
fetchUser('u-1')

type _cases = [
  Expect<NotEqual<UserId, ProductId>>,
  Expect<NotEqual<UserId, string>>,
  Expect<NotEqual<ProductId, string>>,
]
`,
    hints: [
      '`Brand<T, B>` is `T & { readonly __brand: B }`.',
      '`UserId = Brand<string, \'UserId\'>` and `ProductId = Brand<string, \'ProductId\'>`.',
      'In the constructor: `return s as UserId` — the `as` assertion is the trust boundary.',
    ],
    solution: `type Brand<T, B extends string> = T & { readonly __brand: B }

type UserId    = Brand<string, 'UserId'>
type ProductId = Brand<string, 'ProductId'>

function makeUserId(s: string): UserId {
  return s as UserId
}

function makeProductId(s: string): ProductId {
  return s as ProductId
}

declare function fetchUser(id: UserId): void
declare function fetchProduct(id: ProductId): void
`,
  },
  {
    id: 'tier3/11-branded-types/ex2',
    lessonId: 'tier3/11-branded-types',
    title: 'Validated Email brand',
    difficulty: 'hard',
    instructions:
      'Implement an `Email` branded type and a `parseEmail(raw: string): Email` function that validates the input contains `@` before branding it (throw an `Error` if invalid). Then implement `safeSend(to: Email): void` (just `console.log`) that only accepts validated emails. Raw strings should be rejected by the type system.',
    starterCode: `type Brand<T, B extends string> = T & { readonly __brand: B }

// Define Email as a branded string
type Email = unknown

// parseEmail should validate and return a branded Email (throw on invalid)
function parseEmail(raw: string): Email {
  return raw as unknown  // fix this
}

// Only accepts Email — not raw string
function safeSend(to: Email): void {
  console.log('Sending to', to)
}
`,
    testCode: `
const validEmail = parseEmail('alice@example.com')
safeSend(validEmail)  // ✅

// @ts-expect-error -- raw string must not be accepted
safeSend('bob@example.com')

// Runtime: parseEmail throws on invalid input
let threw = false
try { parseEmail('not-an-email') } catch { threw = true }
if (!threw) throw new Error('parseEmail should throw on invalid email')

type _cases = [
  Expect<NotEqual<Email, string>>,
]
`,
    hints: [
      '`Email = Brand<string, \'Email\'>` using the Brand helper.',
      'In `parseEmail`, check `raw.includes(\'@\')` — throw if not found.',
      'Return `raw as Email` after the validation guard.',
    ],
    solution: `type Brand<T, B extends string> = T & { readonly __brand: B }

type Email = Brand<string, 'Email'>

function parseEmail(raw: string): Email {
  if (!raw.includes('@')) throw new Error(\`Invalid email: \${raw}\`)
  return raw as Email
}

function safeSend(to: Email): void {
  console.log('Sending to', to)
}
`,
  },
]
