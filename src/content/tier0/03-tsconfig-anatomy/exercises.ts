import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier0/03-tsconfig-anatomy/ex1',
    lessonId: 'tier0/03-tsconfig-anatomy',
    title: 'Fix a strictNullChecks error',
    difficulty: 'warmup',
    instructions:
      'With `strict` mode enabled, TypeScript knows that `document.getElementById` can return `null`. The code below has a red squiggle because it accesses `.value` without checking for null first. Fix it by adding a null guard so the type of `el` is `HTMLInputElement` (not `HTMLInputElement | null`) when you access `.value`.',
    starterCode: `// Strict mode is on — HTMLInputElement | null cannot be used directly.
function getInputValue(id: string): string {
  const el = document.getElementById(id) as HTMLInputElement | null
  return el.value   // ← error: Object is possibly 'null'
}

console.log('Fix the null access above')
`,
    testCode: `
type _return = ReturnType<typeof getInputValue>
type _cases = [
  Expect<Equal<_return, string>>,
]
`,
    hints: [
      'Check if `el` is null before accessing `.value`.',
      'Use an `if (!el)` guard and throw or return early, or use the optional chain `el?.value ?? \'\'`.',
      'if (!el) return \'\'\nreturn el.value',
    ],
    solution: `function getInputValue(id: string): string {
  const el = document.getElementById(id) as HTMLInputElement | null
  if (!el) return ''
  return el.value
}

console.log('Fix the null access above')
`,
  },
  {
    id: 'tier0/03-tsconfig-anatomy/ex2',
    lessonId: 'tier0/03-tsconfig-anatomy',
    title: 'Spot the noImplicitAny error',
    difficulty: 'easy',
    instructions:
      "With `strict` on, every function parameter must have an explicit type. The `formatCurrency` function below has two untyped parameters — TypeScript flags them as implicit `any`. Add the correct types: `amount` is a `number` and `currency` is a `string`.",
    starterCode: `// Add type annotations to silence the implicit-any errors.
function formatCurrency(amount, currency) {
  return \`\${currency}\${amount.toFixed(2)}\`
}

console.log(formatCurrency(19.99, '$'))
`,
    testCode: `
type _params = Parameters<typeof formatCurrency>
type _cases = [
  Expect<Equal<_params, [number, string]>>,
  Expect<NotEqual<_params[0], any>>,
  Expect<NotEqual<_params[1], any>>,
]
`,
    hints: [
      'Add `: number` after `amount` and `: string` after `currency`.',
      'function formatCurrency(amount: number, currency: string)',
    ],
    solution: `function formatCurrency(amount: number, currency: string): string {
  return \`\${currency}\${amount.toFixed(2)}\`
}

console.log(formatCurrency(19.99, '$'))
`,
  },
]
