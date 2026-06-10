# Arrays & Tuples

JavaScript arrays can hold anything in any position. TypeScript lets you say exactly what they hold — and with tuples, exactly how many elements they hold and what type each position is.

## Typing arrays: `T[]` vs `Array<T>`

Both syntaxes are identical; pick the one your team prefers:

```ts playground
const names: string[]     = ['Alice', 'Bob']
const scores: Array<number> = [98, 87, 73]

// Arrays of objects:
const users: Array<{ id: number; name: string }> = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]

console.log(names[0], scores.length, users[1].name)
```

The inferred type of an array literal is the union of all element types:

```ts playground
const mixed = [1, 'hello', true]   // inferred: (string | number | boolean)[]

// TypeScript is happy with any of these:
mixed.push(42)
mixed.push('world')

console.log(mixed)
```

## `readonly` arrays

Use `readonly T[]` (or `ReadonlyArray<T>`) when you want to prevent mutation:

```ts playground
const config: readonly string[] = ['prod', 'eu-west-1']

// These are all errors — uncomment to verify:
// config.push('extra')    // ❌ push does not exist on ReadonlyArray
// config[0] = 'dev'       // ❌ index signature is read-only

// Safe: methods that return a new array are fine.
const more = config.concat('us-east-1')
console.log(config, more)
```

## Tuples: fixed-length, fixed-type arrays

A tuple is an array with an exact number of elements where each position has its own type. The clearest real-world example is React's `useState`:

```ts playground
// Simulating useState's return type:
declare function useState<T>(init: T): [T, (value: T) => void]

const [count, setCount] = useState(0)
// count is number, setCount is (value: number) => void

// Tuples are great for coordinates, key-value pairs, min-max ranges:
type Point    = [number, number]
type Range    = [min: number, max: number]   // labeled — same type, better docs

const origin: Point = [0, 0]
const age: Range    = [18, 65]

console.log(origin, age, count)
```

## Optional and rest elements in tuples

```ts playground
// Optional last element:
type OptionalZ = [number, number, number?]
const p2: OptionalZ = [1, 2]       // ✅ third is optional
const p3: OptionalZ = [1, 2, 3]    // ✅

// Rest elements for variable-length prefixes:
type StringsThenNumber = [...string[], number]
const sn: StringsThenNumber = ['a', 'b', 'c', 42]  // ✅

console.log(p2, p3, sn)
```

## Tuple vs array inference

TypeScript infers `number[]` from `[1, 2, 3]`, not the tuple `[1, 2, 3]`. Use `as const` or an explicit annotation to keep the tuple:

```ts playground
const inferred = [1, 'hello']           // (string | number)[]  — array
const tuple: [number, string] = [1, 'hello']  // exactly [number, string]
const constTuple = [1, 'hello'] as const      // readonly [1, "hello"]

// Hover each to compare inferred types.
console.log(inferred, tuple, constTuple)
```

## Where you'll see this in real apps

- **`useState` return type** — React types it as `[S, Dispatch<SetStateAction<S>>]`, a classic tuple. Destructuring gives you correct types for both slots automatically.
- **CSV / matrix data** — `string[][]` or `Array<Array<string>>` for tabular data; typed tuples for rows with known columns.
- **Coordinates** — `[lat: number, lng: number]` is a labeled tuple; many geo APIs use this pattern.
- **`Promise.all`** results — TypeScript infers a tuple from `Promise.all([fetchUser(), fetchPosts()])` so each resolved value has the right type.
- **React Router** — route params come back as tuples in some hook signatures; typed correctly so destructuring gives you strings.

## Recap

- `T[]` and `Array<T>` are equivalent; use whichever your team prefers.
- `readonly T[]` prevents mutation (push, splice, index assignment).
- Tuples have a fixed length with per-position types — model `[value, setter]` pairs, coordinates, and structured rows.
- TypeScript infers `T[]`, not a tuple; use an explicit annotation or `as const` to preserve the tuple shape.
