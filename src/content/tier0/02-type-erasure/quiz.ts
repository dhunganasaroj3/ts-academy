import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier0/02-type-erasure',
  questions: [
    {
      kind: 'tf',
      id: 't0-te-1',
      prompt: 'TypeScript type annotations are included in the JavaScript that runs in the browser.',
      answer: false,
      explanation:
        'Types are erased during compilation. The output is plain JavaScript — no interface declarations, no parameter annotations, no return type annotations. Browsers and Node.js never see TypeScript syntax.',
    },
    {
      kind: 'mc',
      id: 't0-te-2',
      prompt: 'What does `JSON.parse(someString)` return in TypeScript (without extra configuration)?',
      choices: ['string', 'object', 'any', 'unknown'],
      answer: 2,
      explanation:
        "`JSON.parse` is typed to return `any` in TypeScript's standard library because the actual shape of the parsed value is unknowable at compile time. This means TypeScript won't warn you if you access a non-existent property on the result — it trusts you completely.",
    },
    {
      kind: 'mc',
      id: 't0-te-3',
      prompt: 'A developer writes `const data = response.json() as UserProfile`. What is the risk?',
      choices: [
        'The cast is a TypeScript syntax error',
        'The cast crashes at runtime if the shape is wrong',
        'TypeScript silently accepts the cast even if the actual data has a different shape',
        'The cast works only if UserProfile is an interface, not a type alias',
      ],
      answer: 2,
      explanation:
        'A type assertion (`as UserProfile`) is a promise to TypeScript, not a runtime check. If the actual response has a different shape, TypeScript has no way to know — the types were erased before the code ran. The assertion silences the compiler but provides no protection.',
    },
    {
      kind: 'type-eval',
      id: 't0-te-4',
      prompt: 'After compilation, which of these interfaces exists at runtime?',
      code: `interface Config { host: string; port: number }
enum Status { Active, Inactive }`,
      choices: [
        'Both Config and Status',
        'Only Config',
        'Only Status',
        'Neither — both are erased',
      ],
      answer: 2,
      explanation:
        'Interfaces are fully erased — they exist only as a compile-time tool. A regular `enum` (not `const enum`) compiles to a JavaScript object that exists at runtime. `const enum` members would be inlined and the enum itself erased.',
    },
    {
      kind: 'mc',
      id: 't0-te-5',
      prompt: 'Which of these is a "boundary" where you should validate untrusted data?',
      choices: [
        'Calling a function you defined in the same file',
        'Accessing a property on a locally created object',
        'Parsing a response from `fetch()` or `JSON.parse()`',
        'Reading a TypeScript constant declared with `const`',
      ],
      answer: 2,
      explanation:
        "Data from `fetch()` and `JSON.parse()` comes from outside your program — you have no compile-time guarantee about its shape. This is a boundary where runtime validation is needed. Code you wrote yourself in the same file is already verified by TypeScript at compile time.",
    },
    {
      kind: 'tf',
      id: 't0-te-6',
      prompt: 'Adding TypeScript type annotations to a function increases the size of the compiled JavaScript bundle.',
      answer: false,
      explanation:
        "Type annotations are erased; they contribute zero bytes to the compiled output. You can annotate every variable and every function in your codebase without any impact on bundle size or runtime performance. This is one of TypeScript's key design goals: no runtime cost.",
    },
  ],
}
