import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/06-objects-optional-readonly/ex1',
    lessonId: 'tier1/06-objects-optional-readonly',
    title: 'Model a blog post',
    difficulty: 'warmup',
    instructions:
      'Define `BlogPost` so that `id` and `title` are required strings, `subtitle` is optional, and `publishedAt` is an optional `Date`. All properties must be readonly.',
    starterCode: `// Replace this with the correct interface:
interface BlogPost {
  id: string
  title: string
  subtitle: string
  publishedAt: Date
}
`,
    testCode: `
const draft: BlogPost = { id: '1', title: 'Hello' }

// @ts-expect-error -- id is readonly
draft.id = 'changed'

type _cases = [
  Expect<Equal<BlogPost['id'], string>>,
  Expect<Equal<BlogPost['subtitle'], string | undefined>>,
  Expect<Equal<BlogPost['publishedAt'], Date | undefined>>,
]
`,
    hints: [
      'Use `readonly` before each property name and `?` after for optional ones.',
      'Optional properties become `T | undefined` when you read them.',
      'interface BlogPost { readonly id: string; readonly title: string; readonly subtitle?: string; readonly publishedAt?: Date }',
    ],
    solution: `interface BlogPost {
  readonly id: string
  readonly title: string
  readonly subtitle?: string
  readonly publishedAt?: Date
}
`,
  },
  {
    id: 'tier1/06-objects-optional-readonly/ex2',
    lessonId: 'tier1/06-objects-optional-readonly',
    title: 'Safe header access',
    difficulty: 'easy',
    instructions:
      'The function `getHeader` should accept an index-signature object `{ [key: string]: string }` and a header name, and return `string | undefined` — not just `string` — because the header might not exist. Fix the return type and the implementation.',
    starterCode: `function getHeader(headers: { [key: string]: string }, name: string): string {
  return headers[name]
}
`,
    testCode: `
type _cases = [
  Expect<Equal<ReturnType<typeof getHeader>, string | undefined>>,
]
const h = { 'content-type': 'application/json' }
const ct: string | undefined = getHeader(h, 'content-type')
const missing: string | undefined = getHeader(h, 'authorization')
`,
    hints: [
      'Change the return type from `string` to `string | undefined`.',
      'Index signature access is typed as `string`, but at runtime may be `undefined`. The function signature should reflect reality.',
      'function getHeader(headers: { [key: string]: string }, name: string): string | undefined { return headers[name] }',
    ],
    solution: `function getHeader(headers: { [key: string]: string }, name: string): string | undefined {
  return headers[name]
}
`,
  },
]
