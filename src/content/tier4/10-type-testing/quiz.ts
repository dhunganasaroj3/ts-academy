import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/10-type-testing',
  questions: [
    {
      kind: 'mc',
      id: 't4-tt-1',
      prompt: 'What happens when `@ts-expect-error` is placed above a line that does NOT produce a type error?',
      choices: [
        'Nothing — `@ts-expect-error` is silently ignored',
        'The comment itself becomes a type error: "Unused \'@ts-expect-error\' directive"',
        'TypeScript forces the line to be a type error by widening its type',
        'The line is excluded from type-checking entirely',
      ],
      answer: 1,
      explanation:
        '`@ts-expect-error` has two functions: it suppresses the expected error on the next line, AND it errors if no error occurs. This dual behavior makes it a genuine test assertion — if you fix the underlying bug, the `@ts-expect-error` immediately tells you the test expectation has changed.',
    },
    {
      kind: 'mc',
      id: 't4-tt-2',
      prompt: 'Why is `Equal<A, B>` implemented with function-based conditional types instead of just `A extends B && B extends A`?',
      choices: [
        'Function types are faster to evaluate than intersection types',
        'The function trick catches differences that bidirectional assignability misses, like `any` vs `unknown`',
        'The `&&` operator is not valid in TypeScript type expressions',
        'Function-based types are easier for TypeScript to cache',
      ],
      answer: 1,
      explanation:
        'Bidirectional assignability (`A extends B ? B extends A ? true : false : false`) passes for `any` and `unknown` in ways that aren\'t truly equal. The function trick (`(<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)`) uses TypeScript\'s stricter function type comparison, which catches these edge cases.',
    },
    {
      kind: 'tf',
      id: 't4-tt-3',
      prompt: 'Testing with `Expect<Equal<ActualType, never>>` will always pass even if `ActualType` is not `never`, because `never` is assignable to everything.',
      answer: false,
      explanation:
        '`Equal` is not based on assignability — it uses a function-based comparison. `Equal<string, never>` is `false`, not `true`. So `Expect<Equal<string, never>>` is `Expect<false>` which IS a type error. This is exactly why `Equal` is used instead of simple assignability.',
    },
    {
      kind: 'mc',
      id: 't4-tt-4',
      prompt: 'What is the role of `tsd` in a library\'s CI pipeline?',
      choices: [
        'It runs the library\'s unit tests and measures code coverage',
        'It type-checks `.test-d.ts` files and fails if any `expectType` / `expectError` assertion doesn\'t hold',
        'It generates TypeScript declaration files from JavaScript source',
        'It bundles the library and validates the output for common type errors',
      ],
      answer: 1,
      explanation:
        '`tsd` is a type-testing tool specifically for npm packages. You write `.test-d.ts` files with `expectType<T>(expr)` and `expectError(expr)` assertions. `npx tsd` runs them and fails CI if any assertion fails. It\'s the equivalent of `jest` / `vitest`, but for types only.',
    },
    {
      kind: 'mc',
      id: 't4-tt-5',
      prompt: 'This app\'s exercise checker appends your test code to your implementation and runs `tsc`. Which of the following would cause the combined file to pass?',
      choices: [
        'Your implementation has runtime errors but no type errors',
        'Your implementation satisfies all `Expect<Equal<...>>` type assertions and all `@ts-expect-error` lines have errors on the following line',
        'Your implementation exports the correct functions',
        'Your implementation uses `any` to bypass all type checks',
      ],
      answer: 1,
      explanation:
        'The checker runs `tsc --noEmit`. The file passes only when it has zero TypeScript diagnostics. `Expect<Equal<...>>` failing produces a diagnostic. `@ts-expect-error` without an actual error produces a diagnostic. Using `any` is forbidden by the exercise rules (the checker rejects it).',
    },
  ],
}
