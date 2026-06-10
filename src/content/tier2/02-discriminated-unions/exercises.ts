import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier2/02-discriminated-unions/ex1',
    lessonId: 'tier2/02-discriminated-unions',
    title: 'Model API fetch state',
    difficulty: 'easy',
    instructions:
      'Replace the loose `FetchState` interface with a discriminated union. The union must have exactly four members: `idle`, `loading`, `success` (with `data: T`), and `error` (with `error: Error`). The `getMessage` function body is already written — make the types work.',
    starterCode: `// Replace this loose interface with a discriminated union:
type FetchState<T> = {
  status: string
  data?: T
  error?: Error
}

function getMessage<T>(state: FetchState<T>): string {
  switch ((state as { status: string }).status) {
    case 'idle':    return 'Ready'
    case 'loading': return 'Loading…'
    case 'success': return \`Got \${JSON.stringify((state as { data: T }).data)}\`
    case 'error':   return \`Error: \${(state as { error: Error }).error.message}\`
    default:        return 'Unknown'
  }
}
`,
    testCode: `
// Correct union members exist:
type _idle    = Extract<FetchState<number>, { status: 'idle' }>
type _loading = Extract<FetchState<number>, { status: 'loading' }>
type _success = Extract<FetchState<number>, { status: 'success' }>
type _error   = Extract<FetchState<number>, { status: 'error' }>

type _cases = [
  Expect<NotEqual<_idle,    never>>,
  Expect<NotEqual<_loading, never>>,
  Expect<NotEqual<_success, never>>,
  Expect<NotEqual<_error,   never>>,
  // success member must have data, not data?
  Expect<Equal<_success, { status: 'success'; data: number }>>,
  // error member must have error, not error?
  Expect<Equal<_error,   { status: 'error'; error: Error }>>,
]

function typedGet<T>(state: FetchState<T>): string {
  switch (state.status) {
    case 'idle':    return 'Ready'
    case 'loading': return 'Loading…'
    case 'success': return \`Got \${JSON.stringify(state.data)}\`
    case 'error':   return \`Error: \${state.error.message}\`
  }
}
`,
    hints: [
      'Use `type FetchState<T> = | { status: ... } | { status: ... }` — a union of four object types.',
      "The `success` member has a required `data: T` property (not `data?: T`).",
      "type FetchState<T> = | { status: 'idle' } | { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: Error }",
    ],
    solution: `type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error';   error: Error }

function getMessage<T>(state: FetchState<T>): string {
  switch (state.status) {
    case 'idle':    return 'Ready'
    case 'loading': return 'Loading…'
    case 'success': return \`Got \${JSON.stringify(state.data)}\`
    case 'error':   return \`Error: \${state.error.message}\`
  }
}
`,
  },
  {
    id: 'tier2/02-discriminated-unions/ex2',
    lessonId: 'tier2/02-discriminated-unions',
    title: 'Make impossible state unrepresentable',
    difficulty: 'medium',
    instructions:
      'The `FormState` interface allows impossible combinations (e.g. `isSubmitting: true` and `errors: ["bad"]` simultaneously). Rewrite it as a discriminated union with three states: `idle`, `submitting`, and `error` (with a required `errors: string[]`). The `submitLabel` function must type-check without casts.',
    starterCode: `// BAD: allows impossible states
interface FormState {
  isSubmitting: boolean
  errors?: string[]
  lastSubmitted?: Date
}

function submitLabel(state: FormState): string {
  if (state.isSubmitting) return 'Saving…'
  if (state.errors && state.errors.length > 0) return \`Fix \${state.errors.length} error(s)\`
  return 'Submit'
}
`,
    testCode: `
// All three members must exist:
type _idle       = Extract<FormState, { status: 'idle' }>
type _submitting = Extract<FormState, { status: 'submitting' }>
type _error      = Extract<FormState, { status: 'error' }>

type _cases = [
  Expect<NotEqual<_idle,       never>>,
  Expect<NotEqual<_submitting, never>>,
  Expect<NotEqual<_error,      never>>,
  // error state must have required errors array
  Expect<Equal<_error, { status: 'error'; errors: string[] }>>,
]

// submitLabel must work on the discriminated union (no casts):
function typedLabel(state: FormState): string {
  switch (state.status) {
    case 'idle':        return 'Submit'
    case 'submitting':  return 'Saving…'
    case 'error':       return \`Fix \${state.errors.length} error(s)\`
  }
}

// @ts-expect-error -- 'isSubmitting: true' + 'errors' must NOT co-exist in one type
const _bad: FormState = { status: 'submitting' as 'idle', errors: ['oops'] }
`,
    hints: [
      'Rename the type to use a `status` discriminant instead of boolean flags.',
      "Three members: `{ status: 'idle' }`, `{ status: 'submitting' }`, `{ status: 'error'; errors: string[] }`.",
      "type FormState = | { status: 'idle' } | { status: 'submitting' } | { status: 'error'; errors: string[] }",
    ],
    solution: `type FormState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'error'; errors: string[] }

function submitLabel(state: FormState): string {
  switch (state.status) {
    case 'idle':       return 'Submit'
    case 'submitting': return 'Saving…'
    case 'error':      return \`Fix \${state.errors.length} error(s)\`
  }
}
`,
  },
]
