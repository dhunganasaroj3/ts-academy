import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier1/03-literal-types/ex1',
    lessonId: 'tier1/03-literal-types',
    title: 'Type the traffic light',
    difficulty: 'warmup',
    instructions:
      'Replace `string` with a literal union so only real traffic-light colors are accepted. The tests check that `"red"` works and that the type is exactly the three colors.',
    starterCode: `// Make TrafficColor accept ONLY 'red', 'yellow' or 'green'.
type TrafficColor = string

function nextColor(c: TrafficColor): TrafficColor {
  if (c === 'red') return 'green'
  if (c === 'green') return 'yellow'
  return 'red'
}
`,
    testCode: `
type _cases = [
  Expect<Equal<TrafficColor, 'red' | 'yellow' | 'green'>>,
]
const _ok: TrafficColor = 'red'
// @ts-expect-error -- 'blue' must be rejected
const _bad: TrafficColor = 'blue'
const _next: TrafficColor = nextColor('red')
`,
    hints: [
      'A literal union lists each exact string separated by `|`.',
      "type TrafficColor = 'red' | 'yellow' | 'green'",
    ],
    solution: `type TrafficColor = 'red' | 'yellow' | 'green'

function nextColor(c: TrafficColor): TrafficColor {
  if (c === 'red') return 'green'
  if (c === 'green') return 'yellow'
  return 'red'
}
`,
  },
  {
    id: 'tier1/03-literal-types/ex2',
    lessonId: 'tier1/03-literal-types',
    title: 'Stop the widening',
    difficulty: 'easy',
    instructions:
      'The `request` call fails because `options.method` widened to `string`. Fix the *declaration of `options`* (don’t change `request` or the call) so the code type-checks.',
    starterCode: `type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

declare function request(url: string, method: HttpMethod): void

// Fix this declaration:
const options = {
  url: '/api/users',
  method: 'POST',
}

request(options.url, options.method)
`,
    testCode: `
type _m = typeof options['method']
type _cases = [
  Expect<NotEqual<_m, string>>,
]
`,
    hints: [
      'The property type must stay narrow. Two common fixes: `as const` on the object, or typing the property explicitly.',
      'Appending `as const` after the object literal keeps `method` as the literal type \'POST\'.',
    ],
    solution: `type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

declare function request(url: string, method: HttpMethod): void

const options = {
  url: '/api/users',
  method: 'POST',
} as const

request(options.url, options.method)
`,
  },
]
