import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier3/10-satisfies/ex1',
    lessonId: 'tier3/10-satisfies',
    title: 'Fix the palette — keep literals, validate shape',
    difficulty: 'medium',
    instructions:
      'The `palette` below is annotated as `Record<string, string>`. This means `palette.primary` has type `string`, so we can\'t use it as a literal key in a lookup table. Rewrite the definition so that:\n1. The shape is validated against `Record<string, string>`\n2. The literal types of each color value are preserved\n\nDo not add explicit type annotations for each property.',
    starterCode: `// Current: annotation loses literal types
const palette: Record<string, string> = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
  danger:    '#ef4444',
}
`,
    testCode: `
// These must be literal types, not 'string'
type _cases = [
  Expect<NotEqual<typeof palette.primary, string>>,
  Expect<Equal<typeof palette.primary, '#3b82f6'>>,
  Expect<Equal<typeof palette.secondary, '#6366f1'>>,
  Expect<Equal<typeof palette.danger, '#ef4444'>>,
]
`,
    hints: [
      'Replace the annotation `: Record<string, string>` with a `satisfies` clause.',
      '`satisfies Record<string, string>` goes at the end of the object literal.',
      'const palette = { ... } satisfies Record<string, string>',
    ],
    solution: `const palette = {
  primary:   '#3b82f6',
  secondary: '#6366f1',
  danger:    '#ef4444',
} satisfies Record<string, string>
`,
  },
  {
    id: 'tier3/10-satisfies/ex2',
    lessonId: 'tier3/10-satisfies',
    title: 'Config with satisfies + as const',
    difficulty: 'medium',
    instructions:
      'Define an `appConfig` object with `as const satisfies AppConfig` (type defined below). The config should include `env`, `port`, and `features`. Use the combination so that:\n- The shape is validated against `AppConfig`\n- All literal values are preserved (including the `features` tuple as a readonly tuple)',
    starterCode: `type AppConfig = {
  env: 'development' | 'production' | 'test'
  port: number
  features: readonly string[]
}

// Define appConfig with literal values for all fields
// It should validate against AppConfig AND keep the narrowest types
const appConfig = {
  env: 'development',
  port: 3000,
  features: ['auth', 'analytics'],
}
`,
    testCode: `
// env should be the literal 'development', not the union
type _cases = [
  Expect<Equal<typeof appConfig.env, 'development'>>,
  Expect<Equal<typeof appConfig.port, 3000>>,
  Expect<Equal<typeof appConfig.features, readonly ['auth', 'analytics']>>,
]
`,
    hints: [
      'Apply `as const satisfies AppConfig` after the object literal.',
      '`as const` narrows literals and makes arrays readonly tuples. `satisfies AppConfig` validates the shape.',
      'const appConfig = { env: \'development\', port: 3000, features: [\'auth\', \'analytics\'] } as const satisfies AppConfig',
    ],
    solution: `type AppConfig = {
  env: 'development' | 'production' | 'test'
  port: number
  features: readonly string[]
}

const appConfig = {
  env: 'development',
  port: 3000,
  features: ['auth', 'analytics'],
} as const satisfies AppConfig
`,
  },
]
