# Structural Typing

TypeScript does not care what you *called* a type — it only looks at the *shape*. Two objects with the same properties are interchangeable, even if they were defined in completely different places. This is called **structural typing** (or "duck typing"), and it's both TypeScript's biggest superpower and the source of its most surprising behavior.

## Duck typing: compatibility by shape

```ts playground
interface Named { name: string }
interface Labeled { name: string }   // same shape, different name

function greet(x: Named): string {
  return `Hello, ${x.name}`
}

const labeled: Labeled = { name: 'Alice' }
// Both Named and Labeled have the same shape:
console.log(greet(labeled))   // ✅ — no error!
```

In a *nominal* type system (like Java or C#), `Named` and `Labeled` would be different types and the call above would fail. In TypeScript, shape is all that matters — if `Labeled` has at least the properties that `Named` needs, it is assignable.

## Extra properties are fine on variables

A value can have *more* properties than a type requires. TypeScript checks for the minimum required shape:

```ts playground
interface Point { x: number; y: number }

function print(p: Point) {
  console.log(p.x, p.y)
}

const p3d = { x: 1, y: 2, z: 3 }  // has an extra z
print(p3d)   // ✅ — p3d satisfies Point (has x and y)
```

`p3d` has all the properties of `Point` and more — TypeScript allows the call because `Point` is compatible.

## Excess property checking on fresh object literals

Here is the classic confusion. When you pass an *object literal directly* to a function or assignment, TypeScript adds an **extra layer of checking** — it errors on properties that don't exist in the target type:

```ts playground
interface Point { x: number; y: number }

// Passing through a variable: fine (structural check only)
const p = { x: 1, y: 2, z: 3 }
// ✅ works — variable assignment uses structural check

// Passing a fresh literal directly: FAILS (excess property check)
// Uncomment the line below to see the error:
// const bad: Point = { x: 1, y: 2, z: 3 }  // ❌ 'z' is unexpected

function print(p: Point) { console.log(p.x, p.y) }
print({ x: 1, y: 2, z: 3 })   // ❌ hover the error — excess property check
// But this works:
const pt = { x: 1, y: 2, z: 3 }
print(pt)                       // ✅ passed via variable

console.log('see the difference above')
```

**Why?** Fresh object literals are suspicious — typos like `{ url: '/api' }` when the type wants `{ url: string; methd: string }` would be silently ignored without this extra check. The "pass through a variable" escape hatch is intentional: it signals "I know this has extra stuff."

## Two identical shapes are interchangeable

```ts playground
class Dog { constructor(public name: string) {} }
class Cat { constructor(public name: string) {} }

function pet(animal: { name: string }): string {
  return `Petting ${animal.name}`
}

const d = new Dog('Rex')
const c = new Cat('Mittens')

console.log(pet(d))   // ✅
console.log(pet(c))   // ✅ — same shape, fully compatible
```

This surprises developers coming from Java: `Dog` and `Cat` are interchangeable because their *shape* is the same, despite being different classes. This is intentional — it makes TypeScript play nicely with duck-typed JavaScript idioms.

## Teaser: branded types

Structural typing is powerful but can allow logically incompatible values through. A `UserId` and a `ProductId` are both `number` — structurally identical — but you never want to pass one where the other is expected. The solution is *branded types* (covered in tier 3), which add a phantom marker property to force nominal-style checking.

## Where you'll see this in real apps

- **Duck typing** — libraries like Axios accept any object with a `headers` property, not a specific class instance; structural typing makes this work seamlessly.
- **Excess property checks** — React component props trigger excess property checks on fresh JSX literals; a typo'd prop name (`oncClick` instead of `onClick`) errors immediately.
- **API compatibility** — you can pass a `User` object where `{ id: number }` is expected because `User` satisfies the shape; no casting needed.
- **Test mocks** — partial mock objects satisfy full interfaces as long as they have the tested properties; no need for `as SomeType` casts.
- **Composing shapes** — structural typing makes intersection types (`A & B`) natural: any object with all properties from both `A` and `B` is automatically compatible.

## Recap

- TypeScript checks compatibility by *shape* (structural typing), not by *name* (nominal typing).
- A type with extra properties is assignable to a type requiring fewer — TypeScript checks for the minimum required set.
- **Exception:** fresh object literals trigger excess property checking, which catches typos in direct assignments and function calls.
- Passing the value through a variable bypasses excess property checking (by design).
- Two classes or interfaces with the same properties are completely interchangeable — branded types (tier 3) solve the cases where that's too permissive.
