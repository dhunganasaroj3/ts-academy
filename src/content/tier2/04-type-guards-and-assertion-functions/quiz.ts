import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/04-type-guards-and-assertion-functions',
  questions: [
    {
      kind: 'mc',
      id: 't2-tg-1',
      prompt:
        'What is the return type annotation for a user-defined type guard that checks if a value is a `string`?',
      choices: [
        '`boolean`',
        '`value is string`',
        '`asserts value is string`',
        '`string | false`',
      ],
      answer: 1,
      explanation:
        "A type guard uses the `param is Type` syntax as its return type annotation. This tells TypeScript: if the function returns `true`, narrow `param` to `Type` in the calling code's true branch. `boolean` won't trigger narrowing — it's just a regular boolean function.",
    },
    {
      kind: 'type-eval',
      id: 't2-tg-2',
      prompt: 'What is the type of `pet` inside the `if` block?',
      code: `interface Cat { meow(): void }
interface Dog { bark(): void }
type Pet = Cat | Dog

function isCat(p: Pet): p is Cat {
  return 'meow' in p
}

declare const pet: Pet
if (isCat(pet)) {
  // typeof pet here?
}`,
      choices: ['Cat | Dog', 'Cat', 'Dog', 'Cat & Dog'],
      answer: 1,
      explanation:
        'When a type guard returns `true`, TypeScript narrows the argument to the asserted type (`Cat`) in the true branch. In the `else` branch it would be narrowed to the remainder: `Dog`.',
    },
    {
      kind: 'mc',
      id: 't2-tg-3',
      prompt:
        'What is the key difference between a type guard (`x is T`) and an assertion function (`asserts x is T`)?',
      choices: [
        'Type guards are faster at runtime; assertion functions have more overhead',
        'Type guards return a boolean and narrow inside an `if` block; assertion functions throw on failure and narrow for the rest of the current function scope',
        'Assertion functions only work with primitives; type guards work with any type',
        'They are identical — `asserts` is just an alias for the `is` syntax',
      ],
      answer: 1,
      explanation:
        "A type guard returns `true`/`false` and is used inside `if` conditions — narrowing only applies inside the true branch. An assertion function throws when the check fails; if it returns normally, TypeScript narrows for the entire remaining scope (not just inside an `if`). This makes assertion functions ideal for invariants at the top of functions.",
    },
    {
      kind: 'tf',
      id: 't2-tg-4',
      prompt:
        'TypeScript verifies that a type guard\'s implementation is actually consistent with its `param is T` annotation.',
      answer: false,
      explanation:
        "TypeScript does NOT verify type guard implementations. You can write `function isString(x: unknown): x is string { return true }` and it compiles without error — even though it lies. You, the author, are responsible for ensuring the guard's implementation correctly matches what it claims.",
    },
    {
      kind: 'mc',
      id: 't2-tg-5',
      prompt:
        'Why are type guards particularly valuable in `.filter()` calls?',
      choices: [
        'TypeScript automatically narrows `.filter()` results — type guards are not needed',
        'TypeScript cannot infer narrowing in callbacks, but a type guard as the predicate allows `.filter()` to return the narrowed type',
        'Type guards make `.filter()` run faster because TypeScript skips the runtime check',
        'Type guards are only useful in `.filter()` — not in other array methods',
      ],
      answer: 1,
      explanation:
        "TypeScript's control-flow analysis tracks narrowing inside the current function, but it cannot propagate narrowing into or out of callback functions. When you pass a type guard function as the predicate to `.filter()`, TypeScript uses the guard's `is T` annotation to type the resulting array as `T[]` instead of the original union type.",
    },
    {
      kind: 'type-eval',
      id: 't2-tg-6',
      prompt: 'After the `assertIsString` call, what is the type of `input`?',
      code: `function assertIsString(v: unknown): asserts v is string {
  if (typeof v !== 'string') throw new TypeError('Not a string')
}

function process(input: unknown): string {
  assertIsString(input)
  // typeof input here?
  return input
}`,
      choices: ['unknown', 'string | unknown', 'string', 'never'],
      answer: 2,
      explanation:
        "After an `asserts v is T` function returns (without throwing), TypeScript narrows the argument to `T` for the rest of the surrounding function. So `input` is `string` on the line after `assertIsString(input)`.",
    },
  ],
}
