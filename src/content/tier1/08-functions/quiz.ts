import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/08-functions',
  questions: [
    {
      kind: 'type-eval',
      id: 't1-fn-1',
      prompt: 'What is the type of `result` after this call?',
      code: `function parse(value: string): number
function parse(value: number): string
function parse(value: string | number): number | string {
  return typeof value === 'string' ? parseFloat(value) : value.toString()
}
const result = parse('3.14')`,
      choices: ['string | number', 'string', 'number', 'any'],
      answer: 2,
      explanation:
        'The overload `parse(value: string): number` matches when you pass a `string`. TypeScript picks the first matching overload signature and infers `number` for `result`, not the wider `number | string`.',
    },
    {
      kind: 'mc',
      id: 't1-fn-2',
      prompt: 'Where must an optional parameter appear relative to required parameters?',
      choices: [
        'Before all required parameters',
        'After all required parameters',
        'Anywhere — order does not matter in TypeScript',
        'Only as the first parameter',
      ],
      answer: 1,
      explanation:
        'Optional parameters must come after all required ones. `function f(a?: string, b: number)` is a TypeScript error because a required parameter follows an optional one.',
    },
    {
      kind: 'type-eval',
      id: 't1-fn-3',
      prompt: 'What is the type of `nums` inside this function?',
      code: `function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0)
}`,
      choices: ['number', 'number[]', '...number[]', 'readonly number[]'],
      answer: 1,
      explanation:
        'A rest parameter `...nums: number[]` collects all trailing arguments into an array. Inside the function body, `nums` is typed as `number[]`.',
    },
    {
      kind: 'tf',
      id: 't1-fn-4',
      prompt: 'A function typed as `(a: string) => void` cannot be assigned to a variable typed as `(a: string) => string`.',
      answer: true,
      explanation:
        'A `void` return is not assignable to `string` — the caller of the wider type expects a string back. However, the reverse is fine: a `() => string` IS assignable to `() => void` because the caller simply ignores the return value.',
    },
    {
      kind: 'mc',
      id: 't1-fn-5',
      prompt: 'Why would you use function overloads instead of a union return type like `string | number`?',
      choices: [
        'Overloads compile to smaller JavaScript',
        'TypeScript narrows the return type per input type, so callers get an exact type without casting',
        'Union return types are not allowed in TypeScript',
        'Overloads run faster at runtime',
      ],
      answer: 1,
      explanation:
        'With a union return type, every call site gets `string | number` and callers must narrow themselves. With overloads, `parse(\'3.14\')` returns `number` and `parse(42)` returns `string` — no cast needed. Overloads encode the precise relationship between input and output types.',
    },
  ],
}
