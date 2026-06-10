import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier0/01-why-typescript/ex1',
    lessonId: 'tier0/01-why-typescript',
    title: 'Add type annotations to a JS function',
    difficulty: 'warmup',
    instructions:
      "Annotate the `add` function's parameters and return type. Both parameters are numbers and the function returns a number. The tests check that the types are exactly right — not `any`.",
    starterCode: `// Add parameter types and a return type annotation to this function.
function add(a, b) {
  return a + b
}

console.log(add(2, 3))
`,
    testCode: `
type _params = Parameters<typeof add>
type _return = ReturnType<typeof add>
type _cases = [
  Expect<Equal<_params, [number, number]>>,
  Expect<Equal<_return, number>>,
  Expect<NotEqual<_params[0], any>>,
]
`,
    hints: [
      'Add `: number` after each parameter name, and `: number` before the opening brace.',
      'function add(a: number, b: number): number { ... }',
    ],
    solution: `function add(a: number, b: number): number {
  return a + b
}

console.log(add(2, 3))
`,
  },
  {
    id: 'tier0/01-why-typescript/ex2',
    lessonId: 'tier0/01-why-typescript',
    title: 'Type a simple interface',
    difficulty: 'easy',
    instructions:
      "Define a `Car` interface with three properties: `make` (string), `model` (string), and `year` (number). Then annotate the `describe` function parameter with `Car`. The tests verify the exact shape.",
    starterCode: `// Define the Car interface and annotate the function parameter.
interface Car {
  // TODO: add make, model, year
}

function describe(car) {
  return \`\${car.year} \${car.make} \${car.model}\`
}

const myCar = { make: 'Toyota', model: 'Camry', year: 2022 }
console.log(describe(myCar))
`,
    testCode: `
type _cases = [
  Expect<Equal<Car['make'], string>>,
  Expect<Equal<Car['model'], string>>,
  Expect<Equal<Car['year'], number>>,
]
const _typed: Car = { make: 'Honda', model: 'Civic', year: 2020 }
// @ts-expect-error -- missing year must be rejected
const _bad: Car = { make: 'Ford', model: 'F-150' }
`,
    hints: [
      'Inside the interface, list each property with its name, a colon, and its type.',
      'The function parameter should be annotated as `car: Car`.',
      'interface Car { make: string; model: string; year: number }',
    ],
    solution: `interface Car {
  make: string
  model: string
  year: number
}

function describe(car: Car): string {
  return \`\${car.year} \${car.make} \${car.model}\`
}

const myCar = { make: 'Toyota', model: 'Camry', year: 2022 }
console.log(describe(myCar))
`,
  },
]
