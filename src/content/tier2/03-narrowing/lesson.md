# Type Narrowing

JavaScript developers narrow types constantly — you write `typeof x === 'string'` before calling `.toUpperCase()`, or `x instanceof Date` before calling `.getFullYear()`. TypeScript watches those exact checks and *updates the type* inside each branch. That process is called **control-flow analysis** (CFA), and it's what makes TypeScript's type system feel intelligent rather than bureaucratic.

## `typeof` narrowing

The most common narrowing tool — works on primitives:

```ts playground
function format(value: string | number | boolean): string {
  if (typeof value === 'string') {
    return value.toUpperCase()   // value: string ✅
  }
  if (typeof value === 'number') {
    return value.toFixed(2)      // value: number ✅
  }
  return String(value)           // value: boolean ✅
}

console.log(format('hello'))
console.log(format(3.14159))
console.log(format(true))
```

TypeScript tracks what remains after each `if` — after checking `typeof === 'string'`, that branch can't be number or boolean, and code after the block eliminates string from the remaining union.

## `instanceof` narrowing

For class instances, `instanceof` is the right tool:

```ts playground
class HttpError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message)
  }
}

class ValidationError extends Error {
  constructor(public fields: string[], message: string) {
    super(message)
  }
}

function handleError(err: HttpError | ValidationError | Error): string {
  if (err instanceof HttpError) {
    return `HTTP ${err.statusCode}: ${err.message}`    // err: HttpError
  }
  if (err instanceof ValidationError) {
    return `Bad fields: ${err.fields.join(', ')}`       // err: ValidationError
  }
  return `Error: ${err.message}`                        // err: Error
}

console.log(handleError(new HttpError(404, 'Not found')))
console.log(handleError(new ValidationError(['email'], 'Invalid')))
```

## `in` narrowing

The `in` operator checks if a property exists on an object. This is the right tool when you're working with plain objects that aren't class instances:

```ts playground
interface Cat { meow(): void }
interface Dog { bark(): void }

type Pet = Cat | Dog

function makeSound(pet: Pet): void {
  if ('meow' in pet) {
    pet.meow()   // pet: Cat
  } else {
    pet.bark()   // pet: Dog
  }
}

makeSound({ meow: () => console.log('Meow!') })
makeSound({ bark: () => console.log('Woof!') })
```

`in` is how many duck-typed APIs work — if the property exists, use it.

## Truthiness and equality narrowing

TypeScript also narrows on truthiness checks and `===` comparisons:

```ts playground
function greet(name: string | null | undefined): string {
  if (name) {
    // name is string here — null and undefined are falsy, eliminated
    return `Hello, ${name.trim()}!`
  }
  return 'Hello, stranger!'
}

console.log(greet('  Alice  '))
console.log(greet(null))
console.log(greet(undefined))
```

Equality narrowing with `===` works on literals too:

```ts playground
type Direction = 'north' | 'south' | 'east' | 'west'

function opposite(dir: Direction): Direction {
  if (dir === 'north') return 'south'   // dir narrowed to 'north'
  if (dir === 'south') return 'north'
  if (dir === 'east')  return 'west'
  return 'east'                          // dir narrowed to 'west'
}

console.log(opposite('north'))
console.log(opposite('east'))
```

## How CFA tracks narrowing through branches

TypeScript's control-flow analysis follows `if`/`else`, `return`, and `throw`. After a branch that always returns or throws, the type is removed from what follows:

```ts playground
function process(value: string | null): string {
  // Early return pattern: eliminates null from the rest of the function
  if (value === null) {
    throw new Error('Value must not be null')
  }
  // Here, value is guaranteed to be string:
  return value.toUpperCase()
}

function processAll(values: (string | null)[]): string[] {
  return values
    .filter(v => v !== null)   // still string | null — filter can't narrow arrays
    .map(v => v!.toUpperCase()) // would need a cast — see the Boolean trick below
}

console.log(process('hello'))
```

## The `Boolean` filter gotcha

`Array.prototype.filter` doesn't narrow the array element type on its own — even `filter(Boolean)` returns the same union type:

```ts playground
const values: (string | null)[] = ['Alice', null, 'Bob', null, 'Carol']

// ❌ TypeScript does NOT narrow this automatically:
const names1 = values.filter(Boolean)
// names1 is still (string | null)[] — hover to confirm

// ✅ Use a type predicate to fix it (covered next lesson):
const names2 = values.filter((v): v is string => v !== null)
// names2 is string[] ✅

console.log(names2)
```

## Where you'll see this in real apps

- **Event handler inputs** — a form's `onChange` receives `Event`; after `instanceof InputEvent` you get the specific event type and its properties.
- **Conditional rendering in React** — `if (user) { return <UserProfile user={user} /> }` is TypeScript narrowing; inside the branch `user` is not null.
- **Input validation middleware** — Express/Hono middleware narrows `req.body: unknown` to a known schema type using `in` checks and `typeof`.
- **Catch blocks** — `catch (e)` gives you `unknown`; you `instanceof Error` narrow before accessing `.message`.
- **Feature detection** — `if ('geolocation' in navigator)` is `in` narrowing before accessing the API, both in JS and TypeScript.
- **Discriminated union routing** — checking the discriminant (`if (action.type === 'add')`) *is* narrowing — TypeScript recognizes it as a special case of equality narrowing.

## Recap

- `typeof` narrows primitives; `instanceof` narrows class instances; `in` narrows by property presence; truthiness and `===` narrow literals and nullables.
- TypeScript's CFA tracks the *residual type* through every branch, early return, and throw.
- After an early return/throw eliminates a type, the remainder of the function operates on the narrowed type.
- `array.filter(Boolean)` does NOT narrow the element type — use a type predicate `(v): v is T` instead.
