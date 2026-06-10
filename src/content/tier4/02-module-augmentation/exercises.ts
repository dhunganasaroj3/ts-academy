import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/02-module-augmentation/ex1',
    lessonId: 'tier4/02-module-augmentation',
    title: 'Type window.analytics',
    difficulty: 'medium',
    instructions: `A third-party analytics script attaches itself to \`window\` as \`window.analytics\`. Without any declaration, TypeScript doesn't know it exists.

Add a \`declare global\` block that extends the \`Window\` interface with an \`analytics\` object that has:
- \`track(event: string, props?: Record<string, unknown>): void\`
- \`page(name: string): void\`

The starter code is a module (has \`export {}\`). Do not remove it.`,
    starterCode: `export {}

// Add your declare global augmentation here:
`,
    testCode: `
declare const w: Window & typeof globalThis

// These must type-check:
w.analytics.track('Signup')
w.analytics.track('Purchase', { amount: 99 })
w.analytics.page('Home')

type TrackFn = Window['analytics']['track']
type _cases = [
  Expect<Equal<Parameters<TrackFn>[0], string>>,
]
`,
    hints: [
      'Use `declare global { interface Window { analytics: ... } }` inside a module file.',
      'The `analytics` type is an object with `track` and `page` method signatures.',
      `\`\`\`ts
declare global {
  interface Window {
    analytics: {
      track(event: string, props?: Record<string, unknown>): void
      page(name: string): void
    }
  }
}
\`\`\``,
    ],
    solution: `export {}

declare global {
  interface Window {
    analytics: {
      track(event: string, props?: Record<string, unknown>): void
      page(name: string): void
    }
  }
}
`,
  },
  {
    id: 'tier4/02-module-augmentation/ex2',
    lessonId: 'tier4/02-module-augmentation',
    title: 'Typed process.env',
    difficulty: 'medium',
    instructions: `Extend the \`NodeJS.ProcessEnv\` interface (via \`declare global { namespace NodeJS { interface ProcessEnv { ... } } }\`) to add the following typed keys:

- \`DATABASE_URL: string\`
- \`PORT: string\`
- \`NODE_ENV: 'development' | 'production' | 'test'\`

The starter is a module. Do not remove \`export {}\`.`,
    starterCode: `export {}

// Augment NodeJS.ProcessEnv here:
`,
    testCode: `
declare const env: NodeJS.ProcessEnv

const _db: string = env.DATABASE_URL
const _port: string = env.PORT
const _node: 'development' | 'production' | 'test' = env.NODE_ENV

type _cases = [
  Expect<Equal<NodeJS.ProcessEnv['NODE_ENV'], 'development' | 'production' | 'test'>>,
  Expect<Equal<NodeJS.ProcessEnv['DATABASE_URL'], string>>,
]
`,
    hints: [
      'Nest the interface inside `declare global { namespace NodeJS { ... } }`.',
      'The `ProcessEnv` interface already exists in `@types/node` — you are merging new keys into it.',
      `\`\`\`ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      PORT: string
      NODE_ENV: 'development' | 'production' | 'test'
    }
  }
}
\`\`\``,
    ],
    solution: `export {}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      PORT: string
      NODE_ENV: 'development' | 'production' | 'test'
    }
  }
}
`,
  },
]
