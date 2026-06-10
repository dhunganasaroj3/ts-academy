import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier3/06-template-literal-types',
  questions: [
    {
      kind: 'type-eval',
      id: 't3-tlt-1',
      prompt: 'What does `U` evaluate to?',
      code: `type T = 'hello' | 'world'
type U = \`\${T}_event\``,
      choices: [
        `'hello_event' | 'world_event'`,
        `'hello' | 'world' | '_event'`,
        `string`,
        `'hello_world_event'`,
      ],
      answer: 0,
      explanation:
        'Template literal types distribute over each union member independently, producing one result per member.',
    },
    {
      kind: 'type-eval',
      id: 't3-tlt-2',
      prompt: 'How many members does `E` have?',
      code: `type A = 'a' | 'b' | 'c'
type N = 1 | 2
type E = \`\${A}\${N}\``,
      choices: ['2', '3', '5', '6'],
      answer: 3,
      explanation:
        'Two interpolated unions form a cross product: 3 × 2 = 6 members (`a1, a2, b1, b2, c1, c2`).',
    },
    {
      kind: 'type-eval',
      id: 't3-tlt-3',
      prompt: 'What does `G` evaluate to?',
      code: `type G = \`get\${Capitalize<'name' | 'age'>}\``,
      choices: [
        `'getname' | 'getage'`,
        `'getName' | 'getAge'`,
        `'GetName' | 'GetAge'`,
        `'getNAME' | 'getAGE'`,
      ],
      answer: 1,
      explanation:
        '`Capitalize` uppercases only the first character of each union member, then the template prefixes `get`.',
    },
    {
      kind: 'mc',
      id: 't3-tlt-4',
      prompt: 'Which value is assignable to `type CssVar = `--${string}``?',
      code: `type CssVar = \`--\${string}\``,
      choices: [`'accent'`, `'--accent'`, `'-accent'`, `'var(--accent)'`],
      answer: 1,
      explanation:
        'The pattern requires the string to literally start with `--`; everything after may be any string.',
    },
    {
      kind: 'type-eval',
      id: 't3-tlt-5',
      prompt: 'What does `R` evaluate to?',
      code: `type FirstWord<S extends string> =
  S extends \`\${infer W} \${string}\` ? W : S
type R = FirstWord<'hello brave world'>`,
      choices: [`'hello'`, `'hello brave'`, `'world'`, `string`],
      answer: 0,
      explanation:
        '`infer W` captures the shortest match before the first space; the rest is swallowed by `${string}`. Pattern matching on template literals matches the FIRST occurrence of the separator.',
    },
    {
      kind: 'tf',
      id: 't3-tlt-6',
      prompt: 'A template literal type can both BUILD strings (from unions) and PARSE strings (with infer in a conditional type).',
      answer: true,
      explanation:
        'Building: `${A}:${B}` produces combinations. Parsing: `S extends `${infer Head}/${infer Rest}`` deconstructs. Both directions are used heavily by routing and query-builder libraries.',
    },
  ],
}
