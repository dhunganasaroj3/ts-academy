# Key Remapping with as

A mapped type iterates over keys — but what if you want to *rename* those keys, or *drop* some entirely? The `as` clause inside a mapped type lets you remap the key to something new:

```ts
{ [K in keyof T as NewKey]: T[K] }
```

The expression after `as` is evaluated for each key K. If it evaluates to `never`, that key is **dropped**.

```ts playground
type User = { id: number; name: string; age: number }

// Rename every key to 'get' + Capitalized version
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

type UserGetters = Getters<User>
// {
//   getId:   () => number
//   getName: () => string
//   getAge:  () => number
// }

declare const ug: UserGetters
console.log(typeof ug.getName)  // function
```

The `string & K` intersection is needed because K can be a string, number, or symbol — and `Capitalize` only works on strings.

## Filtering keys with `as never`

Return `never` from the `as` clause to silently drop that key:

```ts playground
type User = { id: number; name: string; age: number; _secret: string }

// Keep only keys that start with a letter (drop _private keys)
type PublicKeys<T> = {
  [K in keyof T as K extends `_${string}` ? never : K]: T[K]
}

type PublicUser = PublicKeys<User>
// { id: number; name: string; age: number }

const u: PublicUser = { id: 1, name: 'Alice', age: 30 }
console.log(u)
```

## Picking by value type — PickByValue

Without `as`, you can only pick keys. With `as never` as a filter, you can pick keys *based on their value type*:

```ts playground
type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K]
}

type Mixed = { id: number; name: string; active: boolean; count: number }

type StringFields = PickByValue<Mixed, string>
// { name: string }

type NumberFields = PickByValue<Mixed, number>
// { id: number; count: number }

const sf: StringFields = { name: 'Alice' }
console.log(sf)
```

## Renaming with template literals — event maps

```ts playground
type Events = { click: MouseEvent; focus: FocusEvent; blur: FocusEvent }

// Generate the on-handler version of each event
type EventHandlers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]?: (event: T[K]) => void
}

type Handlers = EventHandlers<Events>
// { onClick?: (event: MouseEvent) => void
//   onFocus?: (event: FocusEvent) => void
//   onBlur?:  (event: FocusEvent) => void }

declare function attachHandlers(el: HTMLElement, handlers: Handlers): void
// Now attachHandlers gives you typed handler props!
console.log('event map generated from the Events type')
```

## Real example: API field renaming

Backend APIs often use `snake_case`; frontends prefer `camelCase`. You can build the conversion type:

```ts playground
type SnakeToCamel<S extends string> =
  S extends `${infer Head}_${infer Tail}`
    ? `${Head}${Capitalize<SnakeToCamel<Tail>>}`
    : S

type CamelizeKeys<T> = {
  [K in keyof T as SnakeToCamel<string & K>]: T[K]
}

type ApiUser = { user_id: number; first_name: string; last_name: string }
type FrontendUser = CamelizeKeys<ApiUser>
// { userId: number; firstName: string; lastName: string }

console.log('type-level snake_case → camelCase conversion')
```

## Where you'll see this in real apps

- **Getter/setter generation** — ORMs and form libraries generate `getName()`, `setName()` accessors from model types using `as \`get${Capitalize<K>}\``.
- **Event map types** — Vue's emits, React component props, and DOM wrapper libraries generate `on${EventName}` handler types with the `as` clause.
- **API field renaming** — GraphQL codegen and tRPC transformers remap `snake_case` API keys to `camelCase` frontend keys at the type level.
- **`PickByValue`** — picking only the string/number/boolean fields of a type for serialization or diffing — not in the standard library but trivial to write.
- **Filtering internal fields** — stripping underscore-prefixed or symbol-keyed internal fields from a public-facing type.

## Recap

- `[K in keyof T as NewKey]` remaps the key — the expression after `as` can be any type expression.
- Returning `never` from the `as` clause **drops** the key entirely.
- `PickByValue<T, V>` — pick keys whose value type matches V — uses `as T[K] extends V ? K : never`.
- Template literals in the `as` clause enable prefix/suffix renaming (`get${Capitalize<K>}`, `on${Capitalize<K>}`).
- The `string & K` intersection is required to use string-only intrinsics when K is `keyof T` (which includes `symbol`).
