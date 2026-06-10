# Decorators

Decorators are annotations that modify classes, methods, fields, and accessors — written as `@something` directly above the thing they decorate. You've met them if you've used NestJS, Angular, or `class-validator`. TypeScript 5.0 shipped **standard decorators**, aligning with the TC39 proposal that's now Stage 3. This lesson covers the standard form — not the legacy `experimentalDecorators` flag.

## The mental model

A decorator is a **function called by the JavaScript runtime** when the class is defined (not when an instance is created). It receives the decorated thing plus a **context object** that describes what it's decorating. You return a replacement, or return nothing to leave the original intact.

```ts
type ClassDecorator = (target: Function, ctx: ClassDecoratorContext) => Function | void
type MethodDecorator = (target: Function, ctx: ClassMethodDecoratorContext) => Function | void
type FieldDecorator = (target: undefined, ctx: ClassFieldDecoratorContext) => (initialValue: unknown) => unknown | void
```

## A working method decorator

The most common decorator is on methods. Here's a `log` decorator that prints before and after each call:

```ts playground
function log(
  target: (this: unknown, ...args: unknown[]) => unknown,
  ctx: ClassMethodDecoratorContext,
) {
  const name = String(ctx.name)
  return function (this: unknown, ...args: unknown[]) {
    console.log(`→ ${name}(${args.map(String).join(', ')})`)
    const result = target.apply(this, args)
    console.log(`← ${name} returned ${result}`)
    return result
  }
}

class Calculator {
  @log
  add(a: number, b: number) {
    return a + b
  }

  @log
  multiply(a: number, b: number) {
    return a * b
  }
}

const calc = new Calculator()
calc.add(2, 3)
calc.multiply(4, 5)
```

Hit Run — you'll see the log output for each call. The decorator wraps the method and intercepts every invocation.

## Class decorators

A class decorator receives the class constructor and can return a new constructor (or the same one modified). This is how `@Injectable()` in NestJS and `@Component()` in Angular work — they register the class in a dependency injection container.

```ts
// Static example — this syntax works in editors that support TS 5 decorators.
// In NestJS you'd write exactly this:
//
// @Injectable()
// class UserService {
//   constructor(private readonly db: DatabaseService) {}
//   findAll() { return this.db.query('SELECT * FROM users') }
// }
//
// The @Injectable() decorator registers UserService so NestJS can inject it.
```

## Field decorators

Field decorators run when the class is instantiated and can transform the initial value. `class-validator`'s `@IsEmail()` works this way — it registers metadata on the field that `validate()` reads later.

```ts playground
// A simple "required" field decorator that warns if a field is left empty.
function required(
  _target: undefined,
  ctx: ClassFieldDecoratorContext,
) {
  return function (this: unknown, initialValue: unknown) {
    if (initialValue === undefined || initialValue === '') {
      console.warn(`Field "${String(ctx.name)}" is required`)
    }
    return initialValue
  }
}

class UserForm {
  @required
  email = ''

  @required
  name = 'Alice'
}

const form = new UserForm()
console.log('name:', form.name, '| email:', form.email)
// "email" logs a warning because '' triggers the check.
```

## The context object

Every decorator receives a context object with at minimum:

| Property | What it holds |
|---|---|
| `kind` | `'class'`, `'method'`, `'field'`, `'accessor'`, `'getter'`, `'setter'` |
| `name` | The property name (string or symbol) |
| `static` | Whether the member is static |
| `private` | Whether the member is private |
| `addInitializer` | A hook to run code during class or instance initialization |

`addInitializer` is particularly powerful — it lets decorators register side effects that run at the right time without the decorator itself being impure.

## Accessor decorators

TS 5 standard decorators also support `accessor` — a new keyword that generates a getter/setter pair backed by a private field. Decorator libraries use this to intercept reads and writes:

```ts
// Standard accessors + decorators pattern (conceptual):
//
// class State {
//   @observable  accessor count = 0
// }
//
// The @observable decorator wraps the getter/setter to trigger re-renders.
// Used by MobX 6+ with standard decorators.
```

## Where NestJS decorators come from

NestJS is currently migrating to standard decorators, but conceptually every NestJS decorator does one of these things:

- **`@Controller('/users')`** — registers metadata (the route prefix) on the class.
- **`@Get('/:id')`** — registers HTTP method + path metadata on the method.
- **`@Injectable()`** — marks the class for dependency injection.
- **`@Body()`, `@Param()`** — annotate method parameters (parameter decorators, a separate API).

All of this metadata is stored using `Reflect.metadata` and read by the NestJS framework at bootstrap. The decorators themselves are thin wrappers around `Reflect.defineMetadata`.

## Where you'll see this in real apps

- **NestJS** — `@Controller()`, `@Get()`, `@Post()`, `@Injectable()`, `@Module()` are the backbone of every NestJS app.
- **class-validator** — `@IsEmail()`, `@MinLength(3)`, `@IsOptional()` — decorators that tag fields; `validate(instance)` reads the tags and runs validators.
- **class-transformer** — `@Expose()`, `@Exclude()`, `@Type(() => Date)` control JSON serialisation.
- **Angular** — `@Component()`, `@Directive()`, `@Pipe()`, `@NgModule()` are all standard-decorator-compatible from Angular 17+.
- **MobX 6** — `@observable`, `@computed`, `@action` use the standard accessor decorator pattern.

## Recap

- Standard decorators (TS 5 / TC39 Stage 3) are called when the class is defined, not when instances are created.
- A method decorator receives the original function and a context object; return a replacement function to wrap it.
- A field decorator returns an initializer function called per-instance to transform initial values.
- The `ctx.kind` property tells you what you're decorating; `ctx.name` gives the property name.
- Most decorator use in production (NestJS, class-validator, Angular) relies on `Reflect.metadata` under the hood — the decorator API itself is the thin, ergonomic surface.
