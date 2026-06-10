import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/07-keyof-typeof-indexed-access',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-kta-1',
      prompt: 'What does `K` evaluate to?',
      code: `interface Config {
  host: string
  port: number
  ssl: boolean
}
type K = keyof Config`,
      choices: [
        'string',
        "'host' | 'port' | 'ssl'",
        "{ host: string; port: number; ssl: boolean }",
        "string | number | boolean",
      ],
      answer: 1,
      explanation:
        "`keyof Config` produces the union of all property *name* types: `'host' | 'port' | 'ssl'`. It is a union of string literal types, not the value types of the properties.",
    },
    {
      kind: 'type-eval',
      id: 't2-kta-2',
      prompt: 'What does `V` evaluate to?',
      code: `const palette = {
  primary: '#0070f3',
  secondary: '#7928ca',
} as const

type V = typeof palette[keyof typeof palette]`,
      choices: [
        'string',
        "'primary' | 'secondary'",
        "'#0070f3' | '#7928ca'",
        "{ primary: string; secondary: string }",
      ],
      answer: 2,
      explanation:
        "`typeof palette` is `{ readonly primary: '#0070f3'; readonly secondary: '#7928ca' }`. `keyof typeof palette` is `'primary' | 'secondary'`. Indexing with that union distributes: `typeof palette['primary'] | typeof palette['secondary']` = `'#0070f3' | '#7928ca'`.",
    },
    {
      kind: 'type-eval',
      id: 't2-kta-3',
      prompt: 'What is the type of `AuthorName`?',
      code: `interface Post {
  id: string
  author: { name: string; email: string }
  tags: string[]
}
type AuthorName = Post['author']['name']`,
      choices: ['string', 'unknown', '{ name: string }', 'Post["author"]'],
      answer: 0,
      explanation:
        "Indexed access chains: `Post['author']` evaluates to `{ name: string; email: string }`, then indexing that with `['name']` gives `string`.",
    },
    {
      kind: 'mc',
      id: 't2-kta-4',
      prompt: 'What is the difference between JavaScript\'s `typeof x` and TypeScript\'s `typeof x` in a type position?',
      choices: [
        'They are identical — TypeScript just adds types on top of the JavaScript operator',
        "JavaScript's `typeof x` returns a string at runtime (e.g. `'string'`); TypeScript's `typeof x` in a type context extracts the compile-time type of `x` (e.g. `string`)",
        "TypeScript's `typeof x` only works for primitive types; JavaScript's works for all values",
        "JavaScript's `typeof x` is the same as TypeScript's `keyof x`",
      ],
      answer: 1,
      explanation:
        "JavaScript's `typeof` is a runtime operator that returns a string like `'string'`, `'number'`, `'object'`. TypeScript's `typeof` in a type position (e.g. `type T = typeof someVariable`) is a compile-time operation that extracts the TypeScript type of the variable — no runtime equivalent.",
    },
    {
      kind: 'type-eval',
      id: 't2-kta-5',
      prompt: 'What does `P` evaluate to?',
      code: `const PERMISSIONS = ['read', 'write', 'delete'] as const
type P = typeof PERMISSIONS[number]`,
      choices: ['string', 'number', "'read' | 'write' | 'delete'", "string[]"],
      answer: 2,
      explanation:
        "`as const` makes the array a `readonly ['read', 'write', 'delete']` tuple with literal types. Indexing with `number` distributes over every numeric index, giving the union of all element types: `'read' | 'write' | 'delete'`.",
    },
    {
      kind: 'mc',
      id: 't2-kta-6',
      prompt:
        'Why is the "derive types from const data" pattern (`type Color = keyof typeof palette`) better than manually writing `type Color = "primary" | "secondary" | ...`?',
      choices: [
        'It runs faster at runtime because TypeScript skips type checks for derived types',
        "The derived type automatically stays in sync with the data — if you add or remove a key from `palette`, the `Color` type updates without any manual change",
        'It prevents other developers from modifying the palette object',
        'Manually written unions can cause naming conflicts that derived types avoid',
      ],
      answer: 1,
      explanation:
        "When you derive `Color` from the const data, the type is computed from the actual data structure. Add `'info'` to palette? The `Color` union now includes `'info'` automatically. With a manually written union, you'd have to update two places and risk them drifting out of sync.",
    },
  ],
}
