import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/14-error-handling',
  questions: [
    {
      kind: 'mc',
      id: 't2-err-1',
      prompt: 'With `useUnknownInCatchVariables: true`, what is the type of `err` in a catch block before any narrowing?',
      choices: ['`any`', '`Error`', '`unknown`', '`never`'],
      answer: 2,
      explanation:
        'With `useUnknownInCatchVariables` (part of `strict: true`), catch variables are typed as `unknown`. This forces you to narrow before accessing properties like `.message`. Before this flag, catch variables were typed as `any`.',
    },
    {
      kind: 'tf',
      id: 't2-err-2',
      prompt: 'TypeScript can track the rejection type of a `Promise` — you can write `Promise<T, E>` to type both the resolved value and the rejection reason.',
      answer: false,
      explanation:
        'TypeScript\'s `Promise<T>` has only one type parameter — the resolved type. The rejection reason is always `unknown` (or `any`). There is no `Promise<T, E>` in TypeScript. To communicate typed errors, return `Promise<Result<T, E>>` instead.',
    },
    {
      kind: 'mc',
      id: 't2-err-3',
      prompt: 'What is the advantage of the `Result<T, E>` pattern over exceptions?',
      choices: [
        'It runs faster at runtime because try/catch has overhead',
        'It makes the possibility of failure visible in the function\'s return type, forcing callers to handle it',
        'It prevents all runtime errors from occurring',
        'It automatically logs errors to the console',
      ],
      answer: 1,
      explanation:
        '`Result<T, E>` makes failure a first-class part of the API surface. Callers see `Result<User, ApiError>` in the return type and know they must handle both the `ok` and `error` cases. Exceptions are invisible in signatures — callers may not know a function can throw.',
    },
    {
      kind: 'type-eval',
      id: 't2-err-4',
      prompt: 'Inside `if (result.ok)`, what properties are accessible on `result`?',
      code: `type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: Error }

declare const result: Result<{ name: string }>

if (result.ok) {
  // What can you access here?
}`,
      choices: [
        'Both `result.value` and `result.error`',
        'Only `result.value` — TypeScript narrows to the `ok: true` branch',
        'Only `result.error` — TypeScript narrows to the error branch',
        'Neither — `result` is `never` inside the if block',
      ],
      answer: 1,
      explanation:
        'Inside `if (result.ok)`, TypeScript narrows `result` to `{ ok: true; value: T }`. Only `value` is present in that branch. `error` does not exist on the `ok: true` variant and would be a type error.',
    },
    {
      kind: 'mc',
      id: 't2-err-5',
      prompt: 'Why do custom error classes extending `Error` sometimes need `Object.setPrototypeOf(this, MyError.prototype)` in their constructor?',
      choices: [
        'To make the error message accessible via `err.message`',
        'To fix `instanceof` checks that break when TypeScript compiles class inheritance to ES5',
        'To add the error to the call stack automatically',
        'To enable the error to be serialized to JSON',
      ],
      answer: 1,
      explanation:
        'When TypeScript (or Babel) compiles `class MyError extends Error` to ES5, the prototype chain is not set correctly for built-in classes like `Error`. `Object.setPrototypeOf(this, MyError.prototype)` restores it, making `err instanceof MyError` work correctly at runtime.',
    },
    {
      kind: 'mc',
      id: 't2-err-6',
      prompt: 'When should you prefer the `Result<T, E>` pattern over throwing exceptions?',
      choices: [
        'Always — exceptions should never be used in TypeScript',
        'For expected failure modes callers should handle (validation errors, not-found, parse failures)',
        'Only in libraries, not in application code',
        'When the error might be `null`',
      ],
      answer: 1,
      explanation:
        'Use `Result` for *expected* failures — things like "user not found," "input failed validation," or "JSON parse failed." These are recoverable situations callers should handle explicitly. Use exceptions for *unexpected* errors: programmer bugs, network failures in middleware, truly unrecoverable states.',
    },
  ],
}
