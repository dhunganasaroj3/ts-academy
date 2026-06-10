import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/01-unions-and-intersections',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-ui-1',
      prompt: 'What does `R` evaluate to?',
      code: `type R = string & number`,
      choices: ['string', 'number', 'never', 'unknown'],
      answer: 2,
      explanation:
        'No runtime value can be both a string and a number simultaneously. TypeScript collapses this impossible intersection to `never`.',
    },
    {
      kind: 'mc',
      id: 't2-ui-2',
      prompt:
        'Given `type T = string | number`, which operations can you perform on a value of type `T` without narrowing first?',
      choices: [
        'Both `.toUpperCase()` and `.toFixed(2)`',
        'Only `.toUpperCase()` — string takes priority',
        'Only methods that exist on both `string` and `number` (like `.toString()`)',
        'No operations — you must narrow to a single type first',
      ],
      answer: 2,
      explanation:
        "TypeScript only allows access to members that are present on every branch of the union. `toString()` exists on both `string` and `number`, so it's safe without narrowing. `toUpperCase()` is string-only and `toFixed()` is number-only — both need a narrowing check first.",
    },
    {
      kind: 'type-eval',
      id: 't2-ui-3',
      prompt: 'What is the type of `merged`?',
      code: `interface A { x: number }
interface B { y: string }
type merged = A & B`,
      choices: [
        '{ x: number } | { y: string }',
        '{ x: number; y: string }',
        'never',
        '{ x: number } & { y: string } (opaque)',
      ],
      answer: 1,
      explanation:
        'Intersecting object types merges all their properties. An `A & B` value must satisfy both shapes, so it has both `x: number` and `y: string`. TypeScript treats this the same as an inline `{ x: number; y: string }` object type.',
    },
    {
      kind: 'tf',
      id: 't2-ui-4',
      prompt:
        'Under `strictNullChecks`, the type `string` already includes `null` and `undefined`, so `string | null` is redundant.',
      answer: false,
      explanation:
        'Under `strictNullChecks` (which is on by default with `strict: true`), `string` does NOT include `null` or `undefined`. You must explicitly write `string | null` or `string | undefined` to allow those values. This is one of the main safety benefits strict mode provides.',
    },
    {
      kind: 'mc',
      id: 't2-ui-5',
      prompt:
        'A React component needs to accept its own `variant` prop AND all standard `<button>` HTML attributes. Which type best models this?',
      choices: [
        '{ variant: string } | React.ButtonHTMLAttributes<HTMLButtonElement>',
        '{ variant: string } & React.ButtonHTMLAttributes<HTMLButtonElement>',
        '{ variant: string; attrs: React.ButtonHTMLAttributes<HTMLButtonElement> }',
        'React.ButtonHTMLAttributes<HTMLButtonElement>',
      ],
      answer: 1,
      explanation:
        'Intersection (`&`) merges both shapes — the component must satisfy both the custom `variant` prop and all button HTML attributes simultaneously. Union (`|`) would mean the prop is *either* the custom shape *or* the HTML attributes, which is wrong.',
    },
    {
      kind: 'type-eval',
      id: 't2-ui-6',
      prompt: 'What does `V` evaluate to?',
      code: `type A = { kind: 'a'; x: number }
type B = { kind: 'b'; y: string }
type V = (A | B)['kind']`,
      choices: ["'a'", "'b'", "'a' | 'b'", 'string'],
      answer: 2,
      explanation:
        "Indexed access on a union distributes over each member: you get `A['kind'] | B['kind']` = `'a' | 'b'`. This is a key building block for discriminated union narrowing.",
    },
  ],
}
