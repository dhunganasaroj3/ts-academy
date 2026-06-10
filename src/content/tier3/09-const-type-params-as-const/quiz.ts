import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/09-const-type-params-as-const',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-ac-1',
      prompt: 'What is the type of `method`?',
      code: `const obj = { method: 'POST', retries: 3 } as const
type method = typeof obj['method']`,
      choices: [`string`, `'POST'`, `'POST' | string`, `readonly 'POST'`],
      answer: 1,
      explanation:
        '`as const` keeps every property at its literal type. The *type* of the property is the literal `\'POST\'` (the property is readonly, but the type itself is the literal string, not `readonly \'POST\'`).',
    },
    {
      kind: 'type-eval',
      id: 't3-ac-2',
      prompt: 'What does `Route` evaluate to?',
      code: `const ROUTES = ['/home', '/about', '/contact'] as const
type Route = typeof ROUTES[number]`,
      choices: [
        `string`,
        `string[]`,
        `'/home' | '/about' | '/contact'`,
        `readonly ['/home', '/about', '/contact']`,
      ],
      answer: 2,
      explanation:
        '`typeof ROUTES` is `readonly [\'/home\', \'/about\', \'/contact\']`. Indexing a tuple with `number` gives the union of all element types: `\'/home\' | \'/about\' | \'/contact\'`.',
    },
    {
      kind: 'mc',
      id: 't3-ac-3',
      prompt: 'What does `<const T>` on a type parameter (TypeScript 5.0) do?',
      choices: [
        'Prevents T from being reassigned inside the function',
        'Adds `readonly` to the function\'s return type',
        'Infers the narrowest possible literal type for T at each call site, as if `as const` were applied automatically',
        'Makes the function parameter required (non-optional)',
      ],
      answer: 2,
      explanation:
        '`<const T>` is a shorthand for "infer this type parameter at its narrowest". Without it, `identity([\'a\', \'b\'])` infers `string[]`. With `<const T>`, it infers `readonly [\'a\', \'b\']` — no `as const` needed at the call site.',
    },
    {
      kind: 'tf',
      id: 't3-ac-4',
      prompt: '`as const` on an object makes all properties recursively readonly and narrows every leaf value to its literal type.',
      answer: true,
      explanation:
        '`as const` applies recursively: nested objects, nested arrays, every string/number/boolean literal becomes readonly and literal-typed. `{ a: { b: \'x\' } } as const` gives `{ readonly a: { readonly b: \'x\' } }`.',
    },
    {
      kind: 'mc',
      id: 't3-ac-5',
      prompt: 'Which pattern creates a union type from an array of string values at runtime and compile time?',
      choices: [
        '`type Route = \'/home\' | \'/about\'` — written manually',
        '`const ROUTES = [\'/home\', \'/about\'] as const; type Route = typeof ROUTES[number]`',
        '`enum Route { Home = \'/home\', About = \'/about\' }`',
        '`const ROUTES = [\'/home\', \'/about\']; type Route = typeof ROUTES`',
      ],
      answer: 1,
      explanation:
        'The `as const` + `typeof X[number]` pattern derives the union from a single runtime source. Option A requires duplication. Option C uses enums (separate runtime object). Option D gives the array type, not a union of its elements.',
    },
    {
      kind: 'type-eval',
      id: 't3-ac-6',
      prompt: 'What is the type of `r` after `function id<const T>(v: T): T { return v }; const r = id([1, 2, 3])`?',
      code: `function id<const T>(v: T): T { return v }
const r = id([1, 2, 3])`,
      choices: [
        `number[]`,
        `[number, number, number]`,
        `readonly [1, 2, 3]`,
        `(1 | 2 | 3)[]`,
      ],
      answer: 2,
      explanation:
        '`<const T>` infers the narrowest type — equivalent to `as const`. The array `[1, 2, 3]` is inferred as `readonly [1, 2, 3]` with each element at its literal type.',
    },
  ],
}
