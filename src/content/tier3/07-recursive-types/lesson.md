# Recursive Types

In JavaScript, recursive data structures are everywhere: JSON can nest objects inside objects, trees can have child nodes, comment threads can have replies. TypeScript lets you write **recursive type aliases** — types that reference themselves — to model exactly these structures.

```ts playground
// JSON values can be nested indefinitely
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]           // array of JSON values
  | { [key: string]: JSONValue }  // object with JSON values

const config: JSONValue = {
  name: 'app',
  version: 1,
  flags: [true, false],
  meta: { nested: { deep: null } },
}
console.log(JSON.stringify(config))
```

The type refers to itself — TypeScript is fine with this as long as the recursion bottoms out through a structural position (array element, object value, etc.).

## DeepReadonly — recursive mapped type

You can combine mapped types and recursion to transform nested structures:

```ts playground
type DeepReadonly<T> =
  T extends (infer E)[]
    ? ReadonlyArray<DeepReadonly<E>>
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T

type Config = {
  server: { host: string; port: number }
  flags:  string[]
}

type FrozenConfig = DeepReadonly<Config>
// {
//   readonly server: { readonly host: string; readonly port: number }
//   readonly flags:  ReadonlyArray<string>
// }

declare const cfg: FrozenConfig
// cfg.server.host = 'x'  // ❌ readonly
console.log('DeepReadonly goes all the way down')
```

## DeepPartial

```ts playground
type DeepPartial<T> =
  T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T

type User = {
  id: number
  profile: { name: string; avatar: { url: string; size: number } }
}

type PartialUser = DeepPartial<User>
// All levels become optional

const patch: PartialUser = {
  profile: { avatar: { url: 'https://...' } }  // partial at every level
}
console.log(patch)
```

## Recursion depth limits

TypeScript has a hard limit on instantiation depth (~100 levels). Very deep recursion (like a 200-level deep tree) causes an "instantiation is excessively deep" error. For most real data this is not a problem.

```ts
// This will error at compile time if the type recurses more than ~100 times
// Design your types to be bounded, or use a depth counter trick for testing.
```

## Tuple recursion — Reverse and Length

Recursive types work on tuples too, enabling functional-style tuple manipulation:

```ts playground
// Reverse a tuple
type Reverse<T extends any[]> =
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First]
    : []

type R1 = Reverse<[1, 2, 3]>          // [3, 2, 1]
type R2 = Reverse<['a', 'b', 'c', 'd']>  // ['d', 'c', 'b', 'a']
type R3 = Reverse<[]>                 // []

// Get tuple length as a literal number type
type Length<T extends any[]> = T['length']
type L = Length<[string, number, boolean]>  // 3

console.log('type-level list reversal and length')
```

## Modeling tree and nested comment structures

```ts playground
// A tree node that can hold children of the same type
type TreeNode<T> = {
  value: T
  children: TreeNode<T>[]
}

// A nested comment thread
type Comment = {
  id: number
  text: string
  replies: Comment[]
}

const thread: Comment = {
  id: 1,
  text: 'Great post!',
  replies: [
    { id: 2, text: 'Thanks!', replies: [] },
    { id: 3, text: 'Agreed', replies: [
      { id: 4, text: 'Yep', replies: [] }
    ]},
  ]
}
console.log(thread.replies[1].replies[0].text)  // 'Yep'
```

## Where you'll see this in real apps

- **`JSONValue` type** — the most portable recursive type; used in every codebase that handles raw JSON without a schema, e.g., logger payloads, generic API responses.
- **`DeepPartial<T>` / `DeepReadonly<T>`** — popular utilities (lodash types, ts-toolbelt, type-fest) for nested object manipulation; used in React state management and config handling.
- **Tree structures** — file-system trees, ASTs (the TypeScript compiler itself types AST nodes recursively), menu systems, org charts.
- **`Awaited<T>`** — the standard library's recursive unwrapping of nested Promises (`Promise<Promise<string>>` → `string`).
- **tRPC router types** — the router type is a recursive object mapping procedure names to their input/output types, nested for sub-routers.

## Recap

- A recursive type alias references itself in a structural position — arrays, object values, or tuple elements.
- `DeepReadonly<T>` and `DeepPartial<T>` are recursive mapped types that apply a transformation at every nesting level.
- TypeScript enforces an instantiation depth limit (~100); practical data structures rarely hit it.
- Tuple recursion (`[infer Head, ...infer Tail]`) enables functional operations: `Reverse`, `Flatten`, `Concat`.
- `T['length']` on a tuple gives the exact literal number type of its length.
