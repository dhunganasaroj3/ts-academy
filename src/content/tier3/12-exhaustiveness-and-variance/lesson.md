# Exhaustiveness & Variance

Two distinct but essential type-system concepts live in this lesson. **Exhaustiveness checking** makes `switch` statements fail to compile when you add a union member and forget to handle it. **Variance** explains why `Array<Dog>` is not interchangeable with `Array<Animal>` even though `Dog extends Animal`.

## Exhaustiveness — the never-based pattern

`never` has exactly zero values. If TypeScript infers a variable has type `never`, the code path is unreachable. You can exploit this to guard against unhandled cases:

```ts playground
type Shape = 'circle' | 'square' | 'triangle'

function area(shape: Shape): number {
  switch (shape) {
    case 'circle':   return Math.PI
    case 'square':   return 1
    case 'triangle': return 0.5
    default:
      // If every case is handled, shape is never here
      const _exhaustive: never = shape
      throw new Error(`Unhandled shape: ${_exhaustive}`)
  }
}

console.log(area('circle'))
```

Now add `'pentagon'` to the union — TypeScript immediately errors on `const _exhaustive: never = shape` because `'pentagon'` is not `never`. The switch breaks at compile time, not at runtime.

## assertNever helper

Wrap the pattern in a reusable function:

```ts playground
function assertNever(x: never, message = 'Unhandled case'): never {
  throw new Error(`${message}: ${JSON.stringify(x)}`)
}

type Color = 'red' | 'green' | 'blue'

function toHex(c: Color): string {
  switch (c) {
    case 'red':   return '#ff0000'
    case 'green': return '#00ff00'
    case 'blue':  return '#0000ff'
    default:      return assertNever(c)
  }
}

// Try adding 'yellow' to Color — assertNever(c) turns red instantly
console.log(toHex('green'))
```

## Variance — covariant, contravariant, invariant

Variance describes how a generic type `Container<T>` relates to subtype relationships of T.

**Covariant** (same direction): if `Dog extends Animal`, then `Producer<Dog>` should be usable where `Producer<Animal>` is expected. A read-only container is covariant:

```ts playground
// Covariant: return types
type Producer<T> = () => T

class Animal { name: string = 'animal' }
class Dog extends Animal { breed: string = 'lab' }

declare const makeDog: Producer<Dog>
const makeAnimal: Producer<Animal> = makeDog  // ✅ Dog is an Animal — safe on output

// A function that returns Dog can substitute for one that returns Animal:
// callers get at least an Animal (actually a Dog), which satisfies the contract.
console.log('covariant: subtype flows in the SAME direction')
```

**Contravariant** (opposite direction): if `Dog extends Animal`, then `Consumer<Animal>` should be usable where `Consumer<Dog>` is expected. A write-only container is contravariant:

```ts playground
// Contravariant: parameter types
type Consumer<T> = (arg: T) => void

class Animal { name: string = 'animal' }
class Dog extends Animal { breed: string = 'lab' }

declare const handleAnimal: Consumer<Animal>
const handleDog: Consumer<Dog> = handleAnimal  // ✅ safe — Animal handler handles Dogs too

// A handler written for ANY Animal will certainly handle a Dog.
// The reverse is unsafe: a Dog-handler might call .breed on a plain Animal.
console.log('contravariant: subtype flows in the OPPOSITE direction for inputs')
```

## Why Array<Dog> → Array<Animal> is unsafe (but allowed)

Arrays are both readable and writable — they should be invariant. TypeScript allows the covariant assignment, which is a known unsoundness:

```ts playground
class Animal { name: string = 'animal' }
class Dog extends Animal { breed: string = 'labrador' }
class Cat extends Animal { meow() { return 'meow' } }

const dogs: Dog[] = [new Dog()]
const animals: Animal[] = dogs  // TypeScript allows this (covariant)
animals.push(new Cat())         // Now dogs has a Cat in it!

// At runtime, dogs[1] is a Cat — .breed would be undefined
console.log(dogs.length)  // 2 — the Cat snuck in
```

## Method vs property declaration — bivariance trap

`strictFunctionTypes` (part of `strict`) makes function-typed *properties* contravariant. But *method shorthand* declarations remain bivariant for backward compatibility:

```ts playground
interface BivariantMethod {
  compare(other: string): boolean  // method shorthand — bivariant (both directions)
}

interface ContravariantProp {
  compare: (other: string) => boolean  // property — contravariant under strict
}

// Prefer the property arrow style when you want strict variance checking.
console.log('method shorthand = bivariant; property arrow = contravariant')
```

## Where you'll see this in real apps

- **Discriminated union exhaustiveness** — Redux reducers, `useReducer`, and XState all use `assertNever` in the `default` case so that adding a new action type surfaces every unhandled switch at compile time.
- **API response shapes** — after narrowing a discriminated union with statuses `'pending' | 'success' | 'error'`, an `assertNever` default ensures a new `'stale'` status is caught immediately.
- **Covariant return types** — TypeScript's class override rules enforce return-type covariance: an overriding method must return a subtype.
- **Contravariant callbacks** — `Array.prototype.sort`'s comparator expects `(a: T, b: T) => number`; under `strictFunctionTypes`, passing a narrower callback fails correctly.
- **React event handlers** — `onClick: (e: MouseEvent) => void` — a handler typed for the broader `Event` is safe (contravariant); a handler for the narrower `PointerEvent` is not.

## Recap

- `assertNever(x: never)` at the `default` of a switch gives compile-time exhaustiveness — adding a union member immediately breaks the build.
- **Covariant**: output positions. `Producer<Dog>` is assignable to `Producer<Animal>`.
- **Contravariant**: input positions. `Consumer<Animal>` is assignable to `Consumer<Dog>`.
- Arrays are effectively covariant in TypeScript (a known unsoundness) — mutation can introduce runtime type errors.
- Method shorthand declarations are bivariant; property arrow declarations are contravariant under `strictFunctionTypes`.
