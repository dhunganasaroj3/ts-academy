# Typing Functions

In JavaScript a function is just a value — you pass it around, store it, call it with anything. TypeScript models functions as first-class types so you can annotate parameters, return types, and even overloaded signatures that behave differently based on what you pass in.

## Parameter and return annotations

Function parameters always need explicit types because TypeScript cannot infer what callers will pass. Return types are inferred from the body but are worth annotating on exported APIs:

```ts playground
function add(a: number, b: number): number {
  return a + b
}

const greet = (name: string): string => `Hello, ${name}!`

// TypeScript infers return type when you omit it:
function double(n: number) { return n * 2 }   // inferred: number

console.log(add(2, 3), greet('Priya'), double(7))
```

## Optional, default, and rest parameters

```ts playground
// Optional: must come AFTER required params
function buildUrl(base: string, path?: string): string {
  return path ? `${base}/${path}` : base
}

// Default: same position rules as optional
function createUser(name: string, role: string = 'viewer') {
  return { name, role }
}

// Rest: collects remaining args as an array
function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0)
}

console.log(buildUrl('https://api.example.com', 'users'))
console.log(createUser('Alice'))
console.log(sum(1, 2, 3, 4, 5))
```

## Function type expressions

When you want to type a variable or parameter that holds a function, use the arrow syntax:

```ts playground
type Formatter = (value: number) => string
type Handler   = (event: MouseEvent) => void

// A function that accepts a callback:
function transform(values: number[], fmt: Formatter): string[] {
  return values.map(fmt)
}

const currency: Formatter = (n) => `$${n.toFixed(2)}`
console.log(transform([1.5, 2, 9.99], currency))
```

## Call signatures on objects

When a function needs extra properties alongside its callable behavior, use a call signature inside an interface:

```ts playground
interface Logger {
  (message: string): void
  level: 'debug' | 'info' | 'warn' | 'error'
}

// In real apps Express middleware and some utility libraries use this.
declare const log: Logger
log('Starting up...')         // callable
console.log(log.level)        // has properties too
console.log('call signatures model callable objects')
```

## Overloads

Overloads let a function have different input/output type combinations. The canonical example is a `parse` function that returns different types depending on the argument:

```ts playground
// Overload signatures (visible to callers):
function parse(value: string):  number
function parse(value: number):  string
// Implementation signature (not visible to callers):
function parse(value: string | number): number | string {
  if (typeof value === 'string') return parseFloat(value)
  return value.toString()
}

const n = parse('3.14')   // TypeScript knows this is number
const s = parse(42)       // TypeScript knows this is string
console.log(n, s)
```

Use overloads when a single union signature would be too vague — callers deserve to know that `parse(string)` returns exactly `number`, not `number | string`.

## The `this` parameter

TypeScript lets you declare an explicit `this` parameter as the first parameter (it's erased in JS) to type what `this` is inside a function:

```ts
interface Button {
  label: string
  onClick: (this: Button, event: MouseEvent) => void
}
```

This catches cases where you accidentally call the method with the wrong `this` context (a classic JS bug).

## Where you'll see this in real apps

- **Callbacks** — `Array.prototype.map`, `setTimeout`, `addEventListener` all accept typed callbacks; knowing the callback's parameter types eliminates guesswork.
- **Event handlers** — React's `onChange: (event: React.ChangeEvent<HTMLInputElement>) => void` is a typed function expression.
- **Overloaded APIs** — jQuery-style APIs (`$('#el').css(prop)` vs `$('#el').css(prop, val)`), DOM's `getElementById`, and many SDK methods use overloads.
- **Higher-order functions** — middleware factories, decorators, and wrappers all accept functions as parameters and need `(fn: (...args: A) => R) => (...args: A) => R` style types.
- **`this` in class methods** — TypeScript class method `this` is automatically typed; the explicit `this` parameter is needed only for standalone functions used as methods.

## Recap

- Annotate all function parameters; return types are inferred but worth documenting on public APIs.
- `?` makes a parameter optional (after required ones); default values also make parameters optional.
- Rest params use `...name: T[]` syntax and collect trailing arguments into an array.
- Function type expressions `(a: T) => R` type variables and parameters that hold functions.
- Overloads give callers precise return types when a union would be too vague.
