import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/08-utility-types-objects',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-uto-1',
      prompt: 'What is the type of `patch.name`?',
      code: `interface User { id: number; name: string; email: string }
type Patch = Partial<User>
declare const patch: Patch`,
      choices: [`string`, `string | undefined`, `undefined`, `never`],
      answer: 1,
      explanation:
        '`Partial<T>` adds `?` to every property, which means each property becomes `T | undefined`. So `patch.name` is `string | undefined`.',
    },
    {
      kind: 'mc',
      id: 't2-uto-2',
      prompt: 'You want to model a PATCH request body for a `User` type — only the fields being updated are sent. Which utility type fits best?',
      choices: [
        'Required<User>',
        'Readonly<User>',
        'Partial<User>',
        'Record<string, User>',
      ],
      answer: 2,
      explanation:
        '`Partial<User>` makes every field optional, which matches a PATCH body where you only send what changed. `Required` would demand all fields (like a PUT). `Readonly` and `Record` are irrelevant here.',
    },
    {
      kind: 'type-eval',
      id: 't2-uto-3',
      prompt: 'What does `PublicUser` contain?',
      code: `interface User {
  id: number
  name: string
  passwordHash: string
}
type PublicUser = Omit<User, 'passwordHash'>`,
      choices: [
        `{ id: number; name: string }`,
        `{ name: string; passwordHash: string }`,
        `{ id: number; name: string; passwordHash: string }`,
        `{ passwordHash: string }`,
      ],
      answer: 0,
      explanation:
        "`Omit<User, 'passwordHash'>` removes `passwordHash` and keeps the rest: `{ id: number; name: string }`.",
    },
    {
      kind: 'mc',
      id: 't2-uto-4',
      prompt: 'You need a type that maps every `Role` literal to a list of `Permission` strings. Which utility type is the right tool?',
      choices: [
        'Pick<Role, Permission>',
        'Partial<Role>',
        'Record<Role, Permission[]>',
        'Omit<Role, Permission>',
      ],
      answer: 2,
      explanation:
        '`Record<Keys, Value>` creates an object type with the given keys and a uniform value type. `Record<Role, Permission[]>` means each role key maps to an array of permissions.',
    },
    {
      kind: 'tf',
      id: 't2-uto-5',
      prompt: '`Readonly<T>` deeply freezes nested objects — mutating a nested object property is a TypeScript error.',
      answer: false,
      explanation:
        '`Readonly<T>` is shallow: it marks the direct properties of `T` as readonly, but nested objects retain their original mutability. For deep immutability you need a recursive mapped type like `DeepReadonly<T>`.',
    },
    {
      kind: 'type-eval',
      id: 't2-uto-6',
      prompt: 'What does `FormData` evaluate to?',
      code: `interface User { id: number; name: string; email: string; role: string }
type FormData = Pick<User, 'name' | 'email'>`,
      choices: [
        `{ name: string; email: string }`,
        `{ id: number; name: string; email: string; role: string }`,
        `{ id: number; role: string }`,
        `{ name?: string; email?: string }`,
      ],
      answer: 0,
      explanation:
        "`Pick<User, 'name' | 'email'>` keeps only those two properties with their original types, discarding `id` and `role`.",
    },
  ],
}
