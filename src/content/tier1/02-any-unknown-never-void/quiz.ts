import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/02-any-unknown-never-void',
  questions: [
    {
      kind: 'mc',
      id: 't1-aunv-1',
      prompt: 'What is the key difference between `any` and `unknown`?',
      choices: [
        '`any` only works at the top level; `unknown` works everywhere',
        '`unknown` requires you to narrow the type before using the value; `any` does not',
        '`unknown` is faster at runtime than `any`',
        '`any` is a union of all types; `unknown` is a union of none',
      ],
      answer: 1,
      explanation:
        'Both represent "I don\'t know the type", but `unknown` forces you to prove what it is (via typeof, instanceof, or a type guard) before you can read properties or assign it. `any` skips all those checks.',
    },
    {
      kind: 'type-eval',
      id: 't1-aunv-2',
      prompt: 'What is the return type of `fail`?',
      code: `function fail(msg: string): never {
  throw new Error(msg)
}`,
      choices: ['void', 'undefined', 'never', 'any'],
      answer: 2,
      explanation:
        '`never` is the correct return type for a function that always throws and therefore never produces a value. `void` would imply the function returns `undefined`; `never` means execution never reaches a return point.',
    },
    {
      kind: 'tf',
      id: 't1-aunv-3',
      prompt: 'A function typed as `() => void` is forbidden from returning a value.',
      answer: false,
      explanation:
        'A `void` return type means the *caller* should not use the return value, not that the function cannot return one. Arrow functions in an array typed `(() => void)[]` can return values — TypeScript simply ignores them at call sites.',
    },
    {
      kind: 'mc',
      id: 't1-aunv-4',
      prompt: 'With `useUnknownInCatchVariables` enabled (part of `strict`), what is the type of `err` in a `catch` block?',
      choices: ['any', 'Error', 'unknown', 'never'],
      answer: 2,
      explanation:
        'Modern TypeScript (4.0+ with `useUnknownInCatchVariables`) types caught errors as `unknown` because anything can be thrown in JavaScript, not just `Error` objects. You must narrow with `instanceof Error` before accessing `.message`.',
    },
    {
      kind: 'mc',
      id: 't1-aunv-5',
      prompt: 'Which statement about `any` spreading is correct?',
      choices: [
        '`any` stays isolated to the variable it is assigned to',
        'Accessing a property of an `any` value produces another `any`',
        '`any` can only be assigned to `unknown`, not other types',
        'TypeScript warns when you use `any` in strict mode',
      ],
      answer: 1,
      explanation:
        'If `x` is `any`, then `x.foo` is `any`, `x.foo.bar()` is `any`, and so on. This propagation is what makes `any` dangerous — a single untyped value can silently poison a whole call chain.',
    },
  ],
}
