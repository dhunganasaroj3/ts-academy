import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/10-type-testing/ex1',
    lessonId: 'tier4/10-type-testing',
    title: 'Write Expect/Equal assertions to pin a function\'s type',
    difficulty: 'medium',
    instructions: `Use \`Expect\`, \`Equal\`, and \`NotEqual\` to write type assertions that pin the inferred types of the \`pick\` utility function below.

The assertions must check:
1. \`pick({ id: 1, name: 'Alice' }, ['id'])\` returns \`{ id: number }\` (not \`{ id: number; name: string }\`).
2. The return type is NOT \`never\`.
3. \`pick({ id: 1, name: 'Alice', active: true }, ['name', 'active'])\` returns \`{ name: string; active: boolean }\`.

The \`pick\` function and its type are already correct — just write the assertions.`,
    starterCode: `function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) result[key] = obj[key]
  return result
}

// Write your Expect<Equal<...>> assertions below.
// The Expect, Equal, and NotEqual helpers are available as ambient types.
type _tests = [
  // TODO: assertion 1 — pick id only → { id: number }
  // TODO: assertion 2 — return is not never
  // TODO: assertion 3 — pick name and active → { name: string; active: boolean }
]
`,
    testCode: `
// Verify the tests array is a real tuple with three members (not just []):
type _ok = Expect<NotEqual<_tests, []>>
`,
    hints: [
      'Use `ReturnType<typeof pick>` or compute the type directly: `typeof pick<{ id: number; name: string }, "id">` — actually just write the call inline inside the type.',
      'Wrap the function call in a helper: `type PickResult<T extends object, K extends keyof T> = Pick<T, K>` then use it in assertions.',
      `\`\`\`ts
type _tests = [
  Expect<Equal<Pick<{ id: number; name: string }, 'id'>, { id: number }>>,
  NotEqual<Pick<{ id: number; name: string }, 'id'>, never>,
  Expect<Equal<Pick<{ id: number; name: string; active: boolean }, 'name' | 'active'>, { name: string; active: boolean }>>,
]
\`\`\``,
    ],
    solution: `function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) result[key] = obj[key]
  return result
}

type _tests = [
  Expect<Equal<Pick<{ id: number; name: string }, 'id'>, { id: number }>>,
  NotEqual<Pick<{ id: number; name: string }, 'id'>, never>,
  Expect<Equal<Pick<{ id: number; name: string; active: boolean }, 'name' | 'active'>, { name: string; active: boolean }>>,
]
`,
  },
  {
    id: 'tier4/10-type-testing/ex2',
    lessonId: 'tier4/10-type-testing',
    title: 'Use @ts-expect-error to pin rejected assignments',
    difficulty: 'medium',
    instructions: `The \`Email\` branded type below should only be assignable from validated strings (via \`parseEmail\`), not from plain strings.

Add two \`@ts-expect-error\` comments to assert that plain string assignments to \`Email\` are correctly rejected.

Then add one valid assignment (no \`@ts-expect-error\`) to show that \`parseEmail\` does produce the correct type.`,
    starterCode: `type Email = string & { readonly __brand: 'Email' }

function parseEmail(raw: string): Email {
  if (!raw.includes('@')) throw new Error('invalid email')
  return raw as Email
}

// 1. Valid usage — should compile without @ts-expect-error:
const validEmail = parseEmail('alice@example.com')

// 2. Add @ts-expect-error here — direct string assignment must be rejected:
const bad1: Email = 'not-an-email'

// 3. Add @ts-expect-error here — even a valid email string literal must be rejected:
const bad2: Email = 'alice@example.com'
`,
    testCode: `
// The branded type must not be the same as plain string:
type _cases = [
  NotEqual<Email, string>,
  Expect<Equal<typeof validEmail, Email>>,
]
`,
    hints: [
      'Add `// @ts-expect-error` on the line BEFORE each bad assignment.',
      'The comment must be on its own line, immediately above the failing line.',
      'Three lines: `// @ts-expect-error` then `const bad1: Email = "not-an-email"`',
    ],
    solution: `type Email = string & { readonly __brand: 'Email' }

function parseEmail(raw: string): Email {
  if (!raw.includes('@')) throw new Error('invalid email')
  return raw as Email
}

// Valid usage:
const validEmail = parseEmail('alice@example.com')

// @ts-expect-error — direct string assignment must be rejected:
const bad1: Email = 'not-an-email'

// @ts-expect-error — even valid email strings must go through parseEmail:
const bad2: Email = 'alice@example.com'
`,
  },
]
