# type vs interface

Both `type` and `interface` can describe an object shape, and for that use case they are almost interchangeable. Knowing *when* each one shines helps you write code that other developers can extend — and avoids surprises when you open someone else's library.

## Describing objects with both

```ts playground
// interface syntax
interface UserInterface {
  id: number
  name: string
  email: string
}

// type alias syntax
type UserType = {
  id: number
  name: string
  email: string
}

// Both work identically as function parameter types.
function greetUser(user: UserInterface): string {
  return `Hello, ${user.name}`
}

const u: UserType = { id: 1, name: 'Priya', email: 'p@example.com' }
console.log(greetUser(u))   // UserType is compatible with UserInterface
```

TypeScript uses structural typing (covered in a later lesson): a `UserType` value satisfies `UserInterface` because the shapes match. The keyword you used to declare them does not matter.

## What interfaces can do that type aliases cannot

**Declaration merging** — you can declare the same interface name twice and TypeScript merges the declarations:

```ts playground
interface Window {
  myPlugin: () => void
}

// Imagine this second declaration is in a separate file (module augmentation).
interface Window {
  myPlugin: () => void
  myPluginVersion: string
}

// The merged Window now has both properties.
declare const w: Window
w.myPlugin()
console.log('Both interfaces merged into one Window shape')
```

This is how `@types/node` adds `process.env`, how NextAuth augments the `Session` type, and how most "extend a third-party type" patterns work.

**`extends` for inheritance** — interfaces compose cleanly:

```ts playground
interface Animal {
  name: string
}

interface Dog extends Animal {
  breed: string
}

const d: Dog = { name: 'Rex', breed: 'Labrador' }
console.log(d.name, d.breed)
```

## What type aliases can do that interfaces cannot

**Unions** — you cannot write a union with `interface`:

```ts playground
type Result = 'success' | 'error' | 'loading'

type ApiResponse =
  | { status: 'success'; data: unknown }
  | { status: 'error';   message: string }

const r: ApiResponse = { status: 'success', data: { id: 1 } }
console.log(r.status)
```

**Primitives, tuples, mapped types** — all available only via `type`:

```ts
type ID      = string | number
type Pair    = [string, number]
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] }
```

## Practical guidance

For **object shapes**: either works — pick one and be consistent. Most codebases use `interface` for objects that might be extended, and `type` for anything else.

For **library authors**: prefer `interface` so consumers can augment your types with declaration merging.

For **unions, primitives, tuples, computed types**: you must use `type`.

```ts playground
// A realistic mix: interface for the core shape, type for variants.
interface Product {
  id: number
  name: string
  price: number
}

interface DigitalProduct extends Product {
  downloadUrl: string
}

type ProductVariant = Product | DigitalProduct

const item: ProductVariant = {
  id: 1,
  name: 'TypeScript Course',
  price: 49,
  downloadUrl: 'https://example.com/dl/1',
}

console.log(item.name, item.price)
```

## Where you'll see this in real apps

- **React props** — both `interface Props` and `type Props` are widespread; the React docs now lean toward `interface`, but codebase consistency matters more than the choice.
- **API contracts** — interfaces defined in a shared package (e.g. a monorepo's `types/` folder) can be augmented by consumers without touching the source.
- **Library typings** — DefinitelyTyped (`@types/*`) uses `interface` so end users can merge in extra fields via module augmentation.
- **Union-based state** — `type LoadingState = 'idle' | 'loading' | 'success' | 'error'` is always a `type`; interfaces cannot express unions.
- **Utility types** — `type Partial<T>`, `type Pick<T, K>` — the built-in utility types are all `type` aliases because they produce computed shapes.

## Recap

- `interface` and `type` are interchangeable for plain object shapes.
- `interface` uniquely supports declaration merging and is the preferred choice for public library APIs.
- `type` uniquely supports unions, intersections, tuples, primitives, and mapped types.
- When in doubt on an object shape, `interface` is a safe default; use `type` for everything that isn't a plain object.
