import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/04-react-generics-patterns/ex1',
    lessonId: 'tier4/04-react-generics-patterns',
    title: 'Type a generic Select component',
    difficulty: 'medium',
    instructions: `Type the \`Select\` component so that:
- It is generic over a \`Value\` type parameter.
- The \`options\` prop is \`Array<{ label: string; value: Value }>\`.
- The \`onChange\` prop is \`(value: Value) => void\`.
- The \`value\` prop is \`Value\`.

The tests check that \`onChange\` receives the correct type based on the option values.`,
    starterCode: `import type React from 'react'

// Fix the types of SelectProps and the Select function signature:
interface SelectProps {
  options: { label: string; value: unknown }[]
  value: unknown
  onChange: (value: unknown) => void
}

declare function Select(props: SelectProps): React.ReactElement
`,
    testCode: `
import type React from 'react'

// When options have string values, onChange must receive string:
type StringSelectProps = React.ComponentProps<typeof Select<string>>
type OnChangeArg = Parameters<StringSelectProps['onChange']>[0]

type _cases = [
  Expect<Equal<OnChangeArg, string>>,
]
`,
    hints: [
      'Make `SelectProps` generic: `interface SelectProps<Value> { ... }`',
      'Then make `Select` generic too: `declare function Select<Value>(props: SelectProps<Value>): React.ReactElement`',
      'Replace `unknown` with `Value` in the options, value, and onChange types.',
    ],
    solution: `import type React from 'react'

interface SelectProps<Value> {
  options: { label: string; value: Value }[]
  value: Value
  onChange: (value: Value) => void
}

declare function Select<Value>(props: SelectProps<Value>): React.ReactElement
`,
  },
  {
    id: 'tier4/04-react-generics-patterns/ex2',
    lessonId: 'tier4/04-react-generics-patterns',
    title: 'Fix the custom hook return type',
    difficulty: 'medium',
    instructions: `The \`useAsync\` hook currently returns a plain array, which means TypeScript can't tell which element is the data and which is the loading flag.

Fix the return type so the tuple keeps each element's exact type. You must use \`as const\` — do not change the function signature or add explicit return type annotations.`,
    starterCode: `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

function useAsync<T>(fn: () => Promise<T>) {
  const state: AsyncState<T> = { status: 'idle' }
  const run = () => fn().then(() => {})
  // Fix: add 'as const' to the return so the tuple is inferred correctly.
  return [state, run]
}
`,
    testCode: `
const [state, run] = useAsync(async () => 42)

type State = typeof state
type Run = typeof run

type _cases = [
  Expect<Equal<Run, () => Promise<void>>>,
  // state should NOT be a union with (() => Promise<void>):
  Expect<NotEqual<State, AsyncState<number> | (() => Promise<void>)>>,
]
`,
    hints: [
      'Without `as const`, `[state, run]` is inferred as `(AsyncState<T> | (() => Promise<void>))[]`.',
      'With `as const`, the return becomes `readonly [AsyncState<T>, () => Promise<void>]`.',
      'Add `as const` after the closing bracket: `return [state, run] as const`',
    ],
    solution: `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

function useAsync<T>(fn: () => Promise<T>) {
  const state: AsyncState<T> = { status: 'idle' }
  const run = () => fn().then(() => {})
  return [state, run] as const
}
`,
  },
]
