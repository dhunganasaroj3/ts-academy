import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: 'tier3',
  title: 'Tier 3 Exam — Advanced Type-Level Programming',
  ask: 15,
  passPct: 80,
  questions: [
    // ── 01: Conditional Types ───────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-1',
      prompt: 'What does `R` evaluate to?',
      code: `type Flatten<T> = T extends Array<infer E> ? E : T
type R = Flatten<string[]>`,
      choices: [`string[]`, `string`, `never`, `unknown`],
      answer: 1,
      explanation:
        '`string[]` matches `Array<infer E>` with E = `string`, so the then-branch returns `string`.',
    },
    {
      kind: 'mc',
      id: 't3-exam-2',
      prompt: 'When is a generic constraint (`T extends U` on a type param) preferable to a conditional type (`T extends U ? X : Y`)?',
      choices: [
        'When you want to branch the output type depending on whether T matches U',
        'When the function should only work for inputs that match U — passing anything else is a compile error',
        'When you want to distribute over union members of T',
        'When the return type needs to be narrowed to `never`',
      ],
      answer: 1,
      explanation:
        'A constraint is a REQUIREMENT — the caller must supply a matching type. A conditional type is a BRANCH — the return type differs based on T. Use constraints when invalid input makes no sense; use conditionals when you want to handle multiple shapes.',
    },
    // ── 02: Distributive Conditionals ───────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-3',
      prompt: 'What does `R` evaluate to?',
      code: `type Extract<T, U> = T extends U ? T : never
type R = Extract<'a' | 'b' | 'c' | 'd', 'b' | 'd'>`,
      choices: [`'b' | 'd'`, `'a' | 'c'`, `'a' | 'b' | 'c' | 'd'`, `never`],
      answer: 0,
      explanation:
        'Distribution maps each member: `\'a\' → never`, `\'b\' → \'b\'`, `\'c\' → never`, `\'d\' → \'d\'`. `never` collapses out, leaving `\'b\' | \'d\'`.',
    },
    {
      kind: 'tf',
      id: 't3-exam-4',
      prompt: 'A distributive conditional type with `never` as input always produces `never` as output.',
      answer: true,
      explanation:
        '`never` is an empty union — there are no members to distribute over. Any distributive conditional applied to `never` yields `never`. Wrapping in a tuple `[T] extends [never]` disables distribution and allows checking for `never`.',
    },
    // ── 03: infer ───────────────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-5',
      prompt: 'What does `R` evaluate to?',
      code: `type ElementOf<T> = T extends (infer E)[] ? E : never
type R = ElementOf<Array<string | number>>`,
      choices: [`string | number`, `string`, `number`, `never`],
      answer: 0,
      explanation:
        '`Array<string | number>` matches `(infer E)[]` with E = `string | number`. The inferred type is the full element union.',
    },
    {
      kind: 'mc',
      id: 't3-exam-6',
      prompt: 'Which standard library types are implemented using `infer`?',
      choices: [
        '`Partial<T>` and `Readonly<T>`',
        '`Exclude<T, U>` and `NonNullable<T>`',
        '`ReturnType<T>`, `Parameters<T>`, and `Awaited<T>`',
        '`Record<K, V>` and `Required<T>`',
      ],
      answer: 2,
      explanation:
        '`ReturnType<T>` uses `T extends (...args: any[]) => infer R ? R : never`. `Parameters<T>` uses `infer P`. `Awaited<T>` recursively uses `infer V` inside `Promise<infer V>`. The others use mapped types or simple conditionals without `infer`.',
    },
    // ── 04: Mapped Types ─────────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-7',
      prompt: 'What does `R` evaluate to?',
      code: `type T = { a?: string; b: number }
type R = { [K in keyof T]-?: T[K] }`,
      choices: [
        `{ a?: string; b: number }`,
        `{ a: string; b: number }`,
        `{ a: string | undefined; b: number }`,
        `{ a?: string | undefined; b?: number }`,
      ],
      answer: 1,
      explanation:
        '`-?` removes the optional modifier. `a` was `string | undefined` (optional), it becomes `string`. `b` was already required.',
    },
    // ── 05: Key Remapping ────────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-8',
      prompt: 'What does `R` evaluate to?',
      code: `type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K]
}
type R = PickByValue<{ a: string; b: number; c: string }, string>`,
      choices: [
        `{ a: string; b: number; c: string }`,
        `{ a: string; c: string }`,
        `{ b: number }`,
        `string`,
      ],
      answer: 1,
      explanation:
        'Keys `a` and `c` have value type `string`, which extends `string` → they pass. Key `b` has value type `number` → its `as` expression returns `never` → dropped.',
    },
    // ── 06: Template Literal Types ───────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-9',
      prompt: 'How many members does `E` have?',
      code: `type Dir = 'left' | 'right'
type Axis = 'x' | 'y'
type E = \`\${Dir}-\${Axis}\``,
      choices: ['2', '3', '4', '6'],
      answer: 2,
      explanation:
        'Two unions cross-product: 2 × 2 = 4 members: `left-x`, `left-y`, `right-x`, `right-y`.',
    },
    {
      kind: 'mc',
      id: 't3-exam-10',
      prompt: 'What does `Capitalize<\'hello\'>` evaluate to?',
      choices: [`'hello'`, `'HELLO'`, `'Hello'`, `string`],
      answer: 2,
      explanation:
        '`Capitalize` is an intrinsic TypeScript helper that uppercases only the first character: `\'hello\'` → `\'Hello\'`.',
    },
    // ── 07: Recursive Types ──────────────────────────────────────────────────
    {
      kind: 'tf',
      id: 't3-exam-11',
      prompt: 'TypeScript type aliases can reference themselves, enabling recursive types like `type JSONValue = string | number | JSONValue[]`.',
      answer: true,
      explanation:
        'TypeScript supports recursive type aliases when the self-reference is in a structural position (array element, object value, tuple). Immediate self-references (like `type T = T`) are not allowed.',
    },
    {
      kind: 'type-eval',
      id: 't3-exam-12',
      prompt: 'What does `R` evaluate to?',
      code: `type Length<T extends any[]> = T['length']
type R = Length<[string, number]>`,
      choices: [`number`, `2`, `[string, number]`, `never`],
      answer: 1,
      explanation:
        'For a tuple type, `T[\'length\']` gives the exact literal number representing the tuple\'s length. `[string, number]` has 2 elements, so `R` is the literal type `2`.',
    },
    // ── 08: Variadic Tuples ──────────────────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-13',
      prompt: 'What does `R` evaluate to?',
      code: `type Concat<A extends any[], B extends any[]> = [...A, ...B]
type R = Concat<[string], [number, boolean]>`,
      choices: [
        `(string | number | boolean)[]`,
        `[string, number, boolean]`,
        `[string | number, boolean]`,
        `never`,
      ],
      answer: 1,
      explanation:
        'Variadic tuple spreading concatenates element-by-element, preserving each position\'s exact type. The result is the concrete tuple `[string, number, boolean]`.',
    },
    // ── 09: as const & const Type Params ─────────────────────────────────────
    {
      kind: 'type-eval',
      id: 't3-exam-14',
      prompt: 'What does `R` evaluate to?',
      code: `const arr = ['a', 'b', 'c'] as const
type R = typeof arr[number]`,
      choices: [
        `string`,
        `string[]`,
        `'a' | 'b' | 'c'`,
        `readonly ['a', 'b', 'c']`,
      ],
      answer: 2,
      explanation:
        '`as const` makes `arr` a `readonly [\'a\', \'b\', \'c\']`. Indexing a tuple type with `number` yields the union of all element types: `\'a\' | \'b\' | \'c\'`.',
    },
    // ── 10: satisfies ────────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't3-exam-15',
      prompt: 'What does `satisfies` do that a type annotation (`:`) does not?',
      choices: [
        'It validates the value at runtime',
        'It checks the value matches a type WITHOUT widening the inferred type of the expression',
        'It makes all properties readonly',
        'It prevents excess property checks',
      ],
      answer: 1,
      explanation:
        'A type annotation widens the variable\'s type to the annotated type, losing literal inference. `satisfies` checks conformance but keeps the narrow inferred type, so literal property types remain accessible.',
    },
    // ── 11: Branded Types ────────────────────────────────────────────────────
    {
      kind: 'mc',
      id: 't3-exam-16',
      prompt: 'Why does the `__brand` phantom property in branded types not appear at runtime?',
      choices: [
        'TypeScript removes it during compilation as part of type erasure',
        'It is added to a separate prototype chain that is invisible to JavaScript',
        'Object.assign strips it automatically',
        'Branded types are implemented as ES6 Symbols at runtime',
      ],
      answer: 0,
      explanation:
        'TypeScript\'s type system is erased at compile time. The `__brand` property exists only in the type annotation (as an intersection `T & { __brand: B }`). No runtime code adds or checks it — it\'s a pure compile-time phantom.',
    },
    // ── 12: Exhaustiveness & Variance ─────────────────────────────────────────
    {
      kind: 'mc',
      id: 't3-exam-17',
      prompt: 'After all `case` branches are handled in a switch, what type does TypeScript infer for the discriminant in the `default` branch?',
      choices: [
        '`unknown` — because the value could be anything',
        '`never` — because all cases were covered, making default unreachable',
        '`undefined` — the default value of unmatched cases',
        'The original union type',
      ],
      answer: 1,
      explanation:
        'TypeScript narrows the type of a discriminant progressively through each case. After all union members are handled, no values remain — the type narrows to `never`. This is what makes `const _x: never = value` (or `assertNever(value)`) work as an exhaustiveness guard.',
    },
    {
      kind: 'tf',
      id: 't3-exam-18',
      prompt: 'Under `strictFunctionTypes`, function-typed properties (arrow style) are checked contravariantly in parameter positions.',
      answer: true,
      explanation:
        '`strictFunctionTypes` enables contravariant checking for function-typed *properties*. Method shorthand declarations (`f(): void`) remain bivariant for backward compatibility. Prefer the arrow-style `f: () => void` in interfaces when you need strict variance checking.',
    },
  ],
}
