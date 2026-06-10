import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/12-exhaustiveness-and-variance',
  questions: [
    {
      kind: 'mc',
      id: 't3-ev-1',
      prompt: 'What happens when you add `\'pentagon\'` to the `Shape` union and the switch has `const _exhaustive: never = shape` in the default branch?',
      choices: [
        'Nothing — the default branch silently handles it at runtime',
        'A compile-time error: Type \'\'pentagon\'\' is not assignable to type \'never\'',
        'A runtime error when \'pentagon\' is passed',
        'The switch falls through to the next case',
      ],
      answer: 1,
      explanation:
        'After handling all other cases, TypeScript narrows `shape` to `never` — because it should be unreachable. Adding `\'pentagon\'` without handling it means `shape` can be `\'pentagon\'` in the default, which is not assignable to `never`. TypeScript flags this as a compile error.',
    },
    {
      kind: 'tf',
      id: 't3-ev-2',
      prompt: 'The `assertNever` function should have return type `never` because it always throws.',
      answer: true,
      explanation:
        '`never` as a return type means "this function never returns normally" — it always throws. TypeScript uses this fact: after `assertNever(x)`, the compiler knows the code is unreachable. If the return type were `void`, TypeScript would not know execution ends there.',
    },
    {
      kind: 'mc',
      id: 't3-ev-3',
      prompt: 'Which describes covariance?',
      choices: [
        'If `Dog extends Animal`, then `Consumer<Animal>` is assignable to `Consumer<Dog>`',
        'If `Dog extends Animal`, then `Producer<Dog>` is assignable to `Producer<Animal>`',
        'Generic types are always invariant in TypeScript',
        'Covariance applies only to union types',
      ],
      answer: 1,
      explanation:
        'Covariance: the subtype relationship flows in the *same* direction. If `Dog extends Animal`, a `Producer<Dog>` (returns Dog) is assignable to `Producer<Animal>` (returns Animal) — callers get at least an Animal.',
    },
    {
      kind: 'mc',
      id: 't3-ev-4',
      prompt: 'Which describes contravariance?',
      choices: [
        'If `Dog extends Animal`, then `Consumer<Dog>` is assignable to `Consumer<Animal>`',
        'If `Dog extends Animal`, then `Consumer<Animal>` is assignable to `Consumer<Dog>`',
        'Parameters are always covariant in TypeScript',
        'Contravariance only applies to class method return types',
      ],
      answer: 1,
      explanation:
        'Contravariance: the subtype relationship flows in the *opposite* direction for inputs. A `Consumer<Animal>` (accepts any Animal) is assignable to a `Consumer<Dog>` position — a handler that works for any Animal surely works for a Dog.',
    },
    {
      kind: 'mc',
      id: 't3-ev-5',
      prompt: 'Under `strictFunctionTypes`, which declaration style results in contravariant function parameter checking?',
      choices: [
        'Method shorthand: `compare(other: string): boolean`',
        'Property arrow: `compare: (other: string) => boolean`',
        'Both are treated identically under strictFunctionTypes',
        'Neither — TypeScript does not enforce variance on functions',
      ],
      answer: 1,
      explanation:
        'Under `strictFunctionTypes`, function-typed *properties* (arrow style) are checked contravariantly. *Method shorthand* declarations remain bivariant for historical compatibility reasons. Prefer the property arrow style in interfaces when strict variance checking is important.',
    },
    {
      kind: 'tf',
      id: 't3-ev-6',
      prompt: 'TypeScript\'s `Array<T>` is treated as invariant — you cannot assign `Dog[]` to `Animal[]` even when `Dog extends Animal`.',
      answer: false,
      explanation:
        'TypeScript allows the covariant assignment `Dog[]` → `Animal[]`, which is actually unsound — pushing a `Cat` into the `Animal[]` reference corrupts the original `Dog[]` at runtime. This is a known compromise TypeScript makes for practical usability.',
    },
  ],
}
