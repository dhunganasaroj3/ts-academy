import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/09-assertions-and-non-null/ex1',
    lessonId: 'tier1/09-assertions-and-non-null',
    title: 'as const config object',
    difficulty: 'warmup',
    instructions:
      'Add `as const` to the `APP_CONFIG` object so every property becomes a literal type and the object is readonly. The tests check that `APP_CONFIG.env` is the literal `\'production\'`, not just `string`.',
    starterCode: `const APP_CONFIG = {
  env: 'production',
  port: 3000,
  features: ['ssr', 'cdn'],
}
`,
    testCode: `
type _env = typeof APP_CONFIG['env']
type _port = typeof APP_CONFIG['port']
type _features = typeof APP_CONFIG['features']

type _cases = [
  Expect<Equal<_env, 'production'>>,
  Expect<Equal<_port, 3000>>,
  Expect<Equal<_features, readonly ['ssr', 'cdn']>>,
]
`,
    hints: [
      'Append `as const` right after the closing `}` of the object literal.',
      'const APP_CONFIG = { ... } as const',
    ],
    solution: `const APP_CONFIG = {
  env: 'production',
  port: 3000,
  features: ['ssr', 'cdn'],
} as const
`,
  },
  {
    id: 'tier1/09-assertions-and-non-null/ex2',
    lessonId: 'tier1/09-assertions-and-non-null',
    title: 'Narrow instead of assert',
    difficulty: 'easy',
    instructions:
      'The function `getElementText` currently uses `!` to assert the element exists. Refactor it to use a proper null check instead. Return an empty string `""` if the element is `null`. Do not use `!` or `as` in your solution.',
    starterCode: `function getElementText(id: string): string {
  const el = document.getElementById(id)!
  return el.textContent ?? ''
}
`,
    testCode: `
type _ret = ReturnType<typeof getElementText>
type _cases = [
  Expect<Equal<_ret, string>>,
]
`,
    hints: [
      'Remove the `!` and instead check `if (el === null) return ""`.',
      'After the null check, TypeScript knows `el` is `HTMLElement` and `el.textContent` is `string | null`.',
      'function getElementText(id: string): string { const el = document.getElementById(id); if (el === null) return ""; return el.textContent ?? "" }',
    ],
    solution: `function getElementText(id: string): string {
  const el = document.getElementById(id)
  if (el === null) return ''
  return el.textContent ?? ''
}
`,
  },
]
