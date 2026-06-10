import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/12-exhaustiveness-and-variance/ex1',
    lessonId: 'tier3/12-exhaustiveness-and-variance',
    title: 'Fix the exhaustive switch',
    difficulty: 'medium',
    instructions:
      'The `describe` function below is missing a case for `\'loading\'` in the switch — and there\'s no `assertNever` guard. Add the missing case AND add an `assertNever` call in the `default` branch so that future union additions are caught at compile time.\n\nNote: the `assertNever` function is provided for you.',
    starterCode: `type Status = 'pending' | 'loading' | 'success' | 'error'

function assertNever(x: never): never {
  throw new Error('Unhandled case: ' + JSON.stringify(x))
}

function describe(status: Status): string {
  switch (status) {
    case 'pending': return 'Waiting...'
    case 'success': return 'Done!'
    case 'error':   return 'Failed'
    // Missing: 'loading' case
    // Missing: default with assertNever
  }
}
`,
    testCode: `
// All cases should be handled
const _results = [
  describe('pending'),
  describe('loading'),
  describe('success'),
  describe('error'),
]

// Verify return type is string
type _rt = ReturnType<typeof describe>
type _cases = [
  Expect<Equal<_rt, string>>,
]
`,
    hints: [
      'Add a `case \'loading\': return \'Loading...\'` before the default.',
      'Add `default: return assertNever(status)` — once all cases are covered, `status` is `never` in the default.',
      'The function return type should resolve to `string` automatically.',
    ],
    solution: `type Status = 'pending' | 'loading' | 'success' | 'error'

function assertNever(x: never): never {
  throw new Error('Unhandled case: ' + JSON.stringify(x))
}

function describe(status: Status): string {
  switch (status) {
    case 'pending': return 'Waiting...'
    case 'loading': return 'Loading...'
    case 'success': return 'Done!'
    case 'error':   return 'Failed'
    default:        return assertNever(status)
  }
}
`,
  },
  {
    id: 'tier3/12-exhaustiveness-and-variance/ex2',
    lessonId: 'tier3/12-exhaustiveness-and-variance',
    title: 'Prove covariance and contravariance',
    difficulty: 'hard',
    instructions:
      'Complete the definitions so the assignments in the test code compile correctly.\n\n1. Define `Producer<T>` as a type that returns T (covariant position).\n2. Define `Consumer<T>` as a type that accepts T and returns void (contravariant position).\n3. Demonstrate: `Producer<Dog>` is assignable to `Producer<Animal>` (covariance). `Consumer<Animal>` is assignable to `Consumer<Dog>` (contravariance).',
    starterCode: `class Animal { name: string = 'animal' }
class Dog extends Animal { breed: string = 'labrador' }

// 1. Producer<T> — something that produces a T
type Producer<T> = unknown

// 2. Consumer<T> — something that consumes a T
type Consumer<T> = unknown
`,
    testCode: `
declare const makeDog: Producer<Dog>
declare const handleAnimal: Consumer<Animal>

// Covariance: Dog is a subtype of Animal, so Producer<Dog> ⊆ Producer<Animal>
const makeAnimal: Producer<Animal> = makeDog  // ✅ must compile

// Contravariance: Animal is a supertype of Dog, so Consumer<Animal> ⊆ Consumer<Dog>
const handleDog: Consumer<Dog> = handleAnimal  // ✅ must compile

// These must NOT compile (reverse assignments are unsound):
// @ts-expect-error -- Producer<Animal> is NOT assignable to Producer<Dog>
const makeDog2: Producer<Dog> = (null as unknown as Producer<Animal>)

// @ts-expect-error -- Consumer<Dog> is NOT assignable to Consumer<Animal>
const handleAnimal2: Consumer<Animal> = (null as unknown as Consumer<Dog>)

type _cases = [
  Expect<NotEqual<Producer<Animal>, Producer<Dog>>>,
  Expect<NotEqual<Consumer<Animal>, Consumer<Dog>>>,
]
`,
    hints: [
      'Producer<T> should be `() => T` — a function that takes no arguments and returns T.',
      'Consumer<T> should be `(arg: T) => void` — a function that accepts T.',
      'With these definitions, TypeScript enforces return-type covariance and parameter contravariance automatically.',
    ],
    solution: `class Animal { name: string = 'animal' }
class Dog extends Animal { breed: string = 'labrador' }

type Producer<T> = () => T
type Consumer<T> = (arg: T) => void
`,
  },
]
