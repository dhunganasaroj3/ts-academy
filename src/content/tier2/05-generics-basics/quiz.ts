import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/05-generics-basics',
  questions: [
    {
      kind: 'type-eval',
      id: 't2-gb-1',
      prompt: 'What is the inferred type of `result`?',
      code: `function identity<T>(x: T): T { return x }
const result = identity('hello')`,
      choices: ['any', 'string', 'unknown', `'hello'`],
      answer: 1,
      explanation:
        "TypeScript infers `T = string` from the argument `'hello'` and propagates it to the return type. The result is typed as `string` (widened from the string literal, since the argument isn't a const).",
    },
    {
      kind: 'mc',
      id: 't2-gb-2',
      prompt:
        'Why is `function log<T>(value: T): void` a poor use of generics?',
      choices: [
        'TypeScript does not allow generic functions with a void return',
        'The type parameter T is used only once (as the parameter type) — it adds no type-level connection that would be lost by using `unknown` instead',
        'T cannot be inferred when the return type is void',
        'Generic functions must use T in both the parameter and return position',
      ],
      answer: 1,
      explanation:
        "A type parameter earns its keep when it creates a relationship between different parts of a signature (input→output, input→input, etc.). When `T` is used only once, there's no relationship to express — `unknown` is clearer and doesn't imply a non-existent connection.",
    },
    {
      kind: 'type-eval',
      id: 't2-gb-3',
      prompt: 'What is the type of `res.data` given this usage?',
      code: `interface ApiResponse<T> { data: T; status: number }
declare function fetchData<T>(url: string): ApiResponse<T>

interface Post { id: number; title: string }
const res = fetchData<Post>('/api/post/1')
// typeof res.data ?`,
      choices: ['unknown', 'Post', 'ApiResponse<Post>', '{ id: number; title: string } | undefined'],
      answer: 1,
      explanation:
        "The caller specified `T = Post` explicitly. `ApiResponse<Post>` expands to `{ data: Post; status: number }`, so `res.data` is typed as `Post`.",
    },
    {
      kind: 'tf',
      id: 't2-gb-4',
      prompt:
        'You almost always need to write type arguments explicitly (e.g. `identity<string>("hello")`) because TypeScript cannot infer type parameters from function arguments.',
      answer: false,
      explanation:
        'TypeScript infers type parameters from the arguments passed to the function in the vast majority of cases. Explicit type arguments are needed only when inference falls short — for example, when the type parameter does not appear in any argument position (and is only in the return type), or when you want to override the inferred type.',
    },
    {
      kind: 'type-eval',
      id: 't2-gb-5',
      prompt: 'What is the inferred type of `pair`?',
      code: `function makePair<A, B>(a: A, b: B): [A, B] {
  return [a, b]
}
const pair = makePair('hello', 42)`,
      choices: [
        '[string, number]',
        '[any, any]',
        '[unknown, unknown]',
        "['hello', 42]",
      ],
      answer: 0,
      explanation:
        'TypeScript infers `A = string` from the first argument and `B = number` from the second, then substitutes them into the return type `[A, B]` to produce `[string, number]`.',
    },
    {
      kind: 'mc',
      id: 't2-gb-6',
      prompt: 'Which of these is the best use of a generic type parameter?',
      choices: [
        '`function parse<T>(json: string): T` — parses JSON and returns it as T',
        '`function wrap<T>(value: T): { wrapped: T }` — wraps a value and preserves its type',
        '`function logError<T>(err: T): void` — logs any value as an error',
        '`function noop<T>(): void` — a do-nothing function parameterized by T',
      ],
      answer: 1,
      explanation:
        '`wrap<T>` uses T in the input and output — the type parameter creates a meaningful connection between argument and return value. Option A (`parse<T>`) is a common anti-pattern: T is not inferred from any argument, so callers must always supply it and can supply any T they want regardless of what JSON actually contains.',
    },
  ],
}
