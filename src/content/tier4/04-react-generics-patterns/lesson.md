# React + Generics Patterns

React's component model maps naturally onto TypeScript's type system — props are function parameters, JSX is just a function call, and hooks are functions that return values. But when you combine React with generics, you unlock a level of component reuse that would be impossible in plain JavaScript: a `Table<Row>` that knows exactly which columns are valid, or a `Select<Value>` that infers its change handler's type from the option value type.

This lesson is about static type patterns. Playground snippets import React via esm.sh and console.log at the end — they type-check but don't render to the DOM.

## Typing props: children, events, handlers

```ts playground npm
import type React from 'react'

// React.ReactNode is the widest "anything renderable" type.
// React.ReactElement is a JSX element specifically.

interface CardProps {
  title: string
  children: React.ReactNode
  onClose?: () => void
}

// Event handlers use the synthetic event types:
interface InputProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

declare function Card(props: CardProps): React.ReactElement
declare function Input(props: InputProps): React.ReactElement

// ComponentProps<typeof X> extracts props from an existing component:
type CardPropsAgain = React.ComponentProps<typeof Card>
// Identical to CardProps — great for prop-spreading patterns.

console.log('typed: CardPropsAgain has title, children, onClose')
```

## Generic components

A generic `Table` component that knows its column keys:

```ts playground npm
import type React from 'react'

interface Column<Row> {
  key: keyof Row
  header: string
  render?: (value: Row[keyof Row], row: Row) => React.ReactNode
}

interface TableProps<Row> {
  data: Row[]
  columns: Column<Row>[]
}

declare function Table<Row>(props: TableProps<Row>): React.ReactElement

// Usage — TypeScript infers Row = { id: number; name: string; email: string }
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob',   email: 'bob@example.com'   },
]

// 'key' here is constrained to 'id' | 'name' | 'email' — hover it!
const columns = [
  { key: 'name' as const,  header: 'Name' },
  { key: 'email' as const, header: 'Email' },
  // { key: 'age', header: 'Age' }, // ← would be a type error
]

// Type-checks without rendering:
console.log('Column keys are constrained to user object keys')
```

## The JSX generic-arrow gotcha

When you write a generic arrow function component in a `.tsx` file, TypeScript parses `<T>` as a JSX opening tag, not a type parameter. The fix is to add a trailing comma:

```ts playground npm
import type React from 'react'

// BAD in .tsx: <T> is ambiguous — could be JSX
// const identity = <T>(x: T) => x  ← parse error in tsx

// GOOD: the trailing comma signals "this is a type parameter"
const identity = <T,>(x: T): T => x

// For multi-param generics, no comma needed:
const pair = <A, B>(a: A, b: B): [A, B] => [a, b]

const n = identity(42)      // inferred: number
const s = identity('hello') // inferred: string
const p = pair(1, 'two')    // inferred: [number, string]

console.log(n, s, p)
```

Always use `<T,>` in `.tsx` files. In `.ts` files the ambiguity doesn't exist.

## Typing hooks

`useState` accepts a type parameter — use it when the initial value doesn't contain enough information to infer the type:

```ts playground npm
import type React from 'react'

// Inferred automatically — no annotation needed:
declare function useState<S>(initial: S): [S, React.Dispatch<React.SetStateAction<S>>]

const [count, setCount] = useState(0)       // [number, Dispatch<...>]
const [name, setName] = useState('')        // [string, Dispatch<...>]

// Explicit annotation needed when initial value is null/undefined:
const [user, setUser] = useState<{ id: string; name: string } | null>(null)
// Without <...>, TS infers null — then setUser({ id: '1', name: 'Alice' }) would fail.

console.log(count, name, user)
```

Custom hooks return multiple values — use `as const` to keep the tuple type instead of widening to an array:

```ts playground npm
import type React from 'react'

// Without as const, return type is inferred as (boolean | () => void)[]
// That loses the position information — you can't tell which element is which.

declare function useState<S>(s: S): [S, (v: S) => void]

function useToggle(initial: boolean) {
  const [value, setValue] = useState(initial)
  const toggle = () => setValue(!value)
  return [value, toggle] as const
  // return type: readonly [boolean, () => void]
  // NOT:         (boolean | () => void)[]
}

const [isOpen, toggleOpen] = useToggle(false)
// isOpen: boolean, toggleOpen: () => void  ✅

console.log('isOpen:', isOpen, typeof toggleOpen)
```

## forwardRef typing

`React.forwardRef` takes a generic that specifies the element type and optional props:

```ts
// Static example — forwardRef with full typing:
//
// const TextInput = React.forwardRef<HTMLInputElement, InputProps>(
//   (props, ref) => <input {...props} ref={ref} />
// )
//
// Type of ref inside: React.ForwardedRef<HTMLInputElement>
// Callers can now: <TextInput ref={inputRef} ... /> where inputRef is RefObject<HTMLInputElement>
```

## ComponentProps: inheriting props

`React.ComponentProps<typeof X>` extracts the props type of any component. Use it to build wrapper components without repeating the type:

```ts playground npm
import type React from 'react'

interface ButtonProps {
  label: string
  variant?: 'primary' | 'ghost'
  onClick?: () => void
}

declare function Button(props: ButtonProps): React.ReactElement

// IconButton adds an icon but inherits everything else from Button:
type IconButtonProps = React.ComponentProps<typeof Button> & {
  icon: string
}

declare function IconButton(props: IconButtonProps): React.ReactElement

const props: IconButtonProps = {
  label: 'Submit',
  variant: 'primary',
  icon: 'check',
}

console.log(props)
```

If `Button`'s props ever change, `IconButtonProps` updates automatically — no manual sync.

## Where you'll see this in real apps

- **Design system tables** — `Table<Row>` pattern is used by TanStack Table, AG Grid, and Mantine's DataTable — the column type is constrained to actual row keys.
- **Generic form fields** — `Select<Value>` appears in `react-hook-form` (the generic `Controller<TFieldValues>`) and Radix UI's typed selection primitives.
- **`useQuery` hooks** — TanStack Query's `useQuery<TData, TError>` is a real-world generic hook: `const { data } = useQuery<User[]>(...)` gives you fully typed `data`.
- **`forwardRef`** — design systems (shadcn/ui, Mantine, Chakra) use `forwardRef` on every input-like component so consumers can control focus programmatically.
- **`ComponentProps`** — common in "polymorphic component" patterns and when wrapping library components to add custom props.

## Recap

- Type React event handlers with `React.ChangeEvent<HTMLInputElement>`, `React.KeyboardEvent<...>`, etc.
- Generic components use `<Row>` or `<Value>` type parameters to make column/option types depend on data types.
- In `.tsx` files, use `<T,>` (trailing comma) in arrow function generics to avoid JSX parse ambiguity.
- Return `as const` tuples from custom hooks so destructured elements keep their individual types.
- `React.ComponentProps<typeof X>` extracts a component's prop type — use it to build wrapper components without type duplication.
