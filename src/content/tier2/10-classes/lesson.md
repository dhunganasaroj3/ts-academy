# Classes in TypeScript

JavaScript classes work fine without types — you just add properties in the constructor and move on. TypeScript layers type annotations on top of that: field declarations, access modifiers, `implements`, and `abstract`. But it also introduces a subtle and important concept: **a class is simultaneously a value and a type**.

## Field annotations and the constructor shorthand

Without TypeScript you'd write a class like this in JS and it just works. In TS you can annotate fields explicitly, or use the **constructor shorthand** to declare and initialize in one step:

```ts playground
// Explicit field declarations
class UserVerbose {
  id: number
  name: string

  constructor(id: number, name: string) {
    this.id = id
    this.name = name
  }
}

// Constructor shorthand — same result, less noise
class User {
  constructor(
    public readonly id: number,
    public name: string,
  ) {}

  greet(): string {
    return `Hello, I am ${this.name} (id: ${this.id})`
  }
}

const u = new User(1, 'Alice')
console.log(u.greet())
// u.id = 2  // ❌ readonly
```

The shorthand (`public`/`private`/`readonly` before the parameter name) declares the field and assigns it in one go. Most TypeScript codebases use this style.

## Access modifiers: public, private, protected

TypeScript access modifiers are **compile-time only** — they disappear at runtime. JavaScript's `#private` fields are a **runtime** feature that the JavaScript engine enforces:

```ts playground
class BankAccount {
  public owner: string          // accessible anywhere
  private balance: number       // TS compile-time only
  #pin: number                  // JS runtime private — truly hidden

  constructor(owner: string, balance: number, pin: number) {
    this.owner = owner
    this.balance = balance
    this.#pin = pin
  }

  deposit(amount: number): void {
    this.balance += amount
  }

  getBalance(): number {
    return this.balance
  }
}

const acc = new BankAccount('Alice', 1000, 1234)
// acc.balance  // ❌ TypeScript error: private
// acc.#pin     // ❌ SyntaxError at runtime too

acc.deposit(500)
console.log(acc.getBalance())  // 1500
```

When to use which: use TypeScript `private` for internal implementation details you want the compiler to guard. Use `#private` when you need runtime encapsulation (e.g., security-sensitive data in a Node.js service).

## implements: classes as type checks

`implements` tells TypeScript that a class must satisfy an interface or type alias. It does not add any behavior — it is purely a compile-time assertion.

```ts playground
interface Logger {
  log(message: string): void
  error(message: string, err?: unknown): void
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[LOG] ${message}`)
  }

  error(message: string, err?: unknown): void {
    console.error(`[ERR] ${message}`, err)
  }
}

// If you forget a method, TypeScript tells you immediately
class SilentLogger implements Logger {
  log(_message: string): void {}   // swallows it
  error(_message: string): void {} // ✅ err is optional so omitting is fine
}

const logger: Logger = new ConsoleLogger()
logger.log('Server started')
logger.error('Connection failed', new Error('ECONNREFUSED'))
```

## abstract classes

An `abstract` class cannot be instantiated directly — it exists only as a base that concrete subclasses extend. Abstract methods must be implemented by each subclass.

```ts playground
abstract class Shape {
  abstract area(): number
  abstract perimeter(): number

  // Shared concrete behavior
  describe(): string {
    return `Area: ${this.area().toFixed(2)}, Perimeter: ${this.perimeter().toFixed(2)}`
  }
}

class Circle extends Shape {
  constructor(private radius: number) { super() }

  area(): number { return Math.PI * this.radius ** 2 }
  perimeter(): number { return 2 * Math.PI * this.radius }
}

class Rectangle extends Shape {
  constructor(private w: number, private h: number) { super() }

  area(): number { return this.w * this.h }
  perimeter(): number { return 2 * (this.w + this.h) }
}

// new Shape()  // ❌ cannot instantiate abstract class
const shapes: Shape[] = [new Circle(5), new Rectangle(4, 6)]
shapes.forEach(s => console.log(s.describe()))
```

## A class is both value and type

This is the dual nature that trips people up. `class Foo {}` introduces:
1. A **value** `Foo` — the constructor function you call with `new`.
2. A **type** `Foo` — the shape of instances produced by `new Foo()`.

When you need the *constructor's own type* (not the instance type), use `typeof Foo`:

```ts playground
class EventEmitter {
  private listeners: Map<string, (() => void)[]> = new Map()

  on(event: string, fn: () => void): void {
    const list = this.listeners.get(event) ?? []
    this.listeners.set(event, [...list, fn])
  }

  emit(event: string): void {
    this.listeners.get(event)?.forEach(fn => fn())
  }
}

// The instance type
type EmitterInstance = EventEmitter         // typeof an instance

// The constructor type — what a factory function receives
type EmitterConstructor = typeof EventEmitter

function createEmitter(Ctor: EmitterConstructor): EventEmitter {
  return new Ctor()
}

const emitter = createEmitter(EventEmitter)
emitter.on('start', () => console.log('started!'))
emitter.emit('start')
```

## When NOT to use classes

TypeScript does not force you to model everything as a class. Plain objects and functions are often simpler:

```ts
// Class approach — heavy for simple state
class UserService {
  constructor(private db: Database) {}
  getUser(id: number) { return this.db.find(id) }
}

// Function + closure — same thing, less ceremony
function makeUserService(db: Database) {
  return { getUser: (id: number) => db.find(id) }
}
```

Use classes when you need: inheritance hierarchies, `instanceof` checks, or frameworks that require class decorators (NestJS, Angular). For everything else — especially pure data transformations — functions and objects are cleaner.

## Where you'll see this in real apps

- **Dependency injection frameworks** — NestJS, Angular, and InversifyJS use classes with decorators as the primary DI container unit; `implements ServiceInterface` is how you register implementations.
- **Domain models / entities** — TypeORM and MikroORM map database tables to classes; field annotations drive column types.
- **Abstract repository pattern** — `abstract class BaseRepository<T>` with abstract `findById` / `save` methods is a common data-access abstraction.
- **Custom error classes** — `class NotFoundError extends Error` with extra fields is covered in the error-handling lesson.
- **SDK / client classes** — REST/gRPC client SDKs ship as classes so consumers can instantiate with config and call methods.
- **React class components** — still in legacy codebases; `implements React.Component<Props, State>` is the historical pattern.

## Recap

- Annotate fields explicitly or use the constructor shorthand (`public`/`private`/`readonly` params).
- TypeScript `private` is compile-time only; `#private` is runtime-enforced by JS.
- `implements` is a compile-time assertion that a class satisfies an interface.
- `abstract` classes cannot be instantiated; they force subclasses to implement abstract methods.
- A class name is both a value (constructor) and a type (instance shape); use `typeof ClassName` for the constructor type.
- Prefer plain objects and functions when you don't need inheritance or framework class decorators.
