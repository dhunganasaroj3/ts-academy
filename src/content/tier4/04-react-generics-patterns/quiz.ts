import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/04-react-generics-patterns',
  questions: [
    {
      kind: 'mc',
      id: 't4-rg-1',
      prompt: 'Why does `<T>(x: T) => x` fail to parse in a `.tsx` file?',
      choices: [
        'Arrow functions are not allowed in TSX files',
        'TypeScript parses `<T>` as the opening tag of a JSX element',
        'Generic functions must use the `function` keyword in TSX',
        'The `T` parameter must have a constraint in TSX',
      ],
      answer: 1,
      explanation:
        'TSX files extend the parser to recognise JSX syntax. `<T>` looks like a JSX tag to the parser. The fix is `<T,>` — the trailing comma signals that this is a type parameter list, not JSX.',
    },
    {
      kind: 'type-eval',
      id: 't4-rg-2',
      prompt: 'What is the return type of `useToggle(false)` given this implementation?',
      code: `function useToggle(initial: boolean) {
  return [initial, () => {}] as const
}
type R = ReturnType<typeof useToggle>`,
      choices: [
        `[boolean, () => void]`,
        `(boolean | (() => void))[]`,
        `readonly [boolean, () => void]`,
        `readonly (boolean | (() => void))[]`,
      ],
      answer: 2,
      explanation:
        '`as const` on a tuple produces a `readonly` tuple where each element keeps its literal/specific type. Without `as const`, TypeScript widens to `(boolean | (() => void))[]`, losing positional information.',
    },
    {
      kind: 'mc',
      id: 't4-rg-3',
      prompt: 'You\'re building `IconButton` that extends `Button`\'s props. Which approach avoids manually copying Button\'s prop types?',
      choices: [
        '`type IconButtonProps = ButtonProps & { icon: string }`',
        '`type IconButtonProps = React.ComponentProps<typeof Button> & { icon: string }`',
        '`interface IconButtonProps extends React.FC { icon: string }`',
        '`type IconButtonProps = Omit<ButtonProps, never> & { icon: string }`',
      ],
      answer: 1,
      explanation:
        '`React.ComponentProps<typeof Button>` extracts the props type from the component itself. This is better than referencing `ButtonProps` directly because it works even for components that don\'t export their props type, and it stays in sync automatically if the component is renamed or restructured.',
    },
    {
      kind: 'tf',
      id: 't4-rg-4',
      prompt: '`useState(null)` infers the state type as `null`, which means you cannot later call the setter with a User object without a type error.',
      answer: true,
      explanation:
        'TypeScript infers `useState(null)` as `useState<null>`, giving `[null, Dispatch<SetStateAction<null>>]`. The setter only accepts `null`. To allow both `null` and `User`, you must annotate explicitly: `useState<User | null>(null)`.',
    },
    {
      kind: 'mc',
      id: 't4-rg-5',
      prompt: 'In a generic `Table<Row>` component, you constrain a `Column<Row>` where `key: keyof Row`. What does TypeScript catch for you?',
      choices: [
        'Column keys that are not valid property names of the Row type',
        'Tables with more than 10 columns',
        'Rows where values are undefined',
        'Tables used without at least one column',
      ],
      answer: 0,
      explanation:
        '`key: keyof Row` means TypeScript checks that each column\'s `key` is actually a property of the `Row` type. If `Row = { id: number; name: string }`, then `key: \'age\'` is a compile error. This prevents runtime "column key not found" bugs.',
    },
  ],
}
