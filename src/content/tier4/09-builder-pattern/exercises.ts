import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/09-builder-pattern/ex1',
    lessonId: 'tier4/09-builder-pattern',
    title: 'Type a generic state-accumulating builder',
    difficulty: 'hard',
    instructions: `Implement \`Builder<State>\` — a class where each \`.set(key, value)\` call grows the state type and \`.build()\` returns the accumulated state.

Requirements:
- \`set<K extends string, V>(key: K, value: V)\` must return \`Builder<State & Record<K, V>>\`.
- \`build()\` must return \`State\`.
- The runtime implementation should actually store and return the values (use a plain object internally).`,
    starterCode: `class Builder<State extends object> {
  private state: State

  constructor(state: State) {
    this.state = state
  }

  // Fix the return type:
  set<K extends string, V>(key: K, value: V): Builder<unknown> {
    return new Builder({ ...this.state, [key]: value } as unknown)
  }

  // Fix the return type:
  build(): unknown {
    return this.state
  }
}
`,
    testCode: `
const result = new Builder({})
  .set('name', 'Alice')
  .set('age', 30)
  .set('active', true)
  .build()

// Runtime checks:
if (result.name !== 'Alice') throw new Error('name wrong')
if (result.age !== 30) throw new Error('age wrong')
if (result.active !== true) throw new Error('active wrong')

type _cases = [
  Expect<Equal<typeof result.name, string>>,
  Expect<Equal<typeof result.age, number>>,
  Expect<Equal<typeof result.active, boolean>>,
]
`,
    hints: [
      'The return type of `set` should be `Builder<State & Record<K, V>>`.',
      'Cast the intermediate object: `new Builder({ ...this.state, [key]: value } as State & Record<K, V>)`.',
      'The return type of `build` is simply `State` — just change `unknown` to `State`.',
    ],
    solution: `class Builder<State extends object> {
  private state: State

  constructor(state: State) {
    this.state = state
  }

  set<K extends string, V>(key: K, value: V): Builder<State & Record<K, V>> {
    return new Builder({ ...this.state, [key]: value } as State & Record<K, V>)
  }

  build(): State {
    return this.state
  }
}
`,
  },
]
