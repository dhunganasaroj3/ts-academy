import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/07-monorepo-tsconfig/ex1',
    lessonId: 'tier4/07-monorepo-tsconfig',
    title: 'Simulate cross-package type sharing',
    difficulty: 'medium',
    instructions: `In a monorepo, packages share types through imports. Simulate this pattern in a single file:

1. Define a \`User\` type (as if it lives in \`@myapp/shared\`).
2. Define \`CreateUserInput\` as \`Pick<User, 'name' | 'email'>\` (as if it lives in \`@myapp/api\`).
3. Define \`UserCardProps\` as an object with a \`user: User\` field (as if it lives in \`@myapp/web\`).

The tests check that the types are properly derived and that \`UserCardProps['user']\` equals \`User\`.`,
    starterCode: `// Shared types package (@myapp/shared):
type User = unknown

// API package (@myapp/api) — derived from User:
type CreateUserInput = unknown

// Web package (@myapp/web) — uses User:
type UserCardProps = unknown
`,
    testCode: `
type _cases = [
  Expect<Equal<User, { id: string; name: string; email: string; role: 'admin' | 'user' }>>,
  Expect<Equal<CreateUserInput, { name: string; email: string }>>,
  Expect<Equal<UserCardProps, { user: User }>>,
  Expect<Equal<UserCardProps['user']['role'], 'admin' | 'user'>>,
]
`,
    hints: [
      'Start with `type User = { id: string; name: string; email: string; role: "admin" | "user" }`.',
      '`CreateUserInput` should use `Pick<User, "name" | "email">` so it stays in sync with User.',
      '`UserCardProps = { user: User }` — reference the shared type directly.',
    ],
    solution: `// Shared types package (@myapp/shared):
type User = { id: string; name: string; email: string; role: 'admin' | 'user' }

// API package (@myapp/api) — derived from User:
type CreateUserInput = Pick<User, 'name' | 'email'>

// Web package (@myapp/web) — uses User:
type UserCardProps = { user: User }
`,
  },
]
