# Type-Safe Builder Pattern

Fluent APIs — where you chain method calls like `query.select('id').where('active', true).limit(10)` — are a classic JavaScript pattern. In TypeScript, you can make each step in the chain **refine the type**, so the final object's type reflects exactly which methods were called and what values were set. This is the typed builder pattern.

## The core idea: generic state accumulation

The trick is to carry the accumulated state as a type parameter. Each method returns a new builder with the state extended:

```ts playground
// A builder that accumulates 'set' calls as type-level properties.
class Builder<State extends object> {
  private state: State

  constructor(state: State) {
    this.state = state
  }

  // Each 'set' call returns a Builder with State & { [K]: V }
  set<K extends string, V>(key: K, value: V): Builder<State & Record<K, V>> {
    return new Builder({ ...this.state, [key]: value } as State & Record<K, V>)
  }

  build(): State {
    return this.state
  }
}

// Start with an empty builder:
const result = new Builder({})
  .set('name', 'Alice')
  .set('age', 30)
  .set('role', 'admin' as const)
  .build()

// result has type: {} & { name: string } & { age: number } & { role: 'admin' }
console.log(result.name, result.age, result.role)
```

After each `.set()` call, the type of the builder grows. By the time you call `.build()`, TypeScript knows every property that was set.

## A typed query builder

Here's a more realistic example — a SQL-like query builder where `select` constrains which fields appear in the result:

```ts playground
type Selectable = Record<string, unknown>

class Query<Table extends Selectable, Selected extends keyof Table = never> {
  private _table: string
  private _selected: (keyof Table)[] = []

  constructor(table: string) {
    this._table = table
  }

  select<K extends keyof Table>(...keys: K[]): Query<Table, Selected | K> {
    const next = new Query<Table, Selected | K>(this._table)
    next._selected = [...this._selected, ...keys] as (keyof Table)[]
    return next
  }

  // The result type only contains the selected columns:
  execute(): Pick<Table, Selected>[] {
    console.log(`SELECT ${String(this._selected)} FROM ${this._table}`)
    return []
  }
}

type UserTable = { id: string; name: string; email: string; createdAt: Date }

const users = new Query<UserTable>('users')
  .select('id', 'name')
  .execute()

// users: Pick<UserTable, 'id' | 'name'>[]  →  { id: string; name: string }[]
// Hover 'users' — email and createdAt are not in the result type!
console.log('Query built and typed:', Array.isArray(users))
```

TypeScript knows that after `.select('id', 'name')`, the result can only have `id` and `name`. If you tried to access `users[0].email`, you'd get a compile error.

## Method chaining with `this` types

The `this` return type preserves the concrete class type through a chain, enabling subclass compatibility:

```ts playground
class BaseBuilder {
  private data: Record<string, unknown> = {}

  set(key: string, value: unknown): this {
    this.data[key] = value
    return this  // 'this' — the concrete type, not BaseBuilder
  }

  build() { return this.data }
}

class SpecialBuilder extends BaseBuilder {
  validate(): this {
    console.log('validating...')
    return this
  }
}

// Thanks to 'this' return type, chaining works on SpecialBuilder:
const result = new SpecialBuilder()
  .set('x', 1)
  .validate()   // still SpecialBuilder, not BaseBuilder
  .set('y', 2)
  .build()

console.log(result)
```

Without `this` return types, `.set()` would return `BaseBuilder` and `.validate()` wouldn't be available after `.set()`.

## Preventing invalid states at the type level

You can use the accumulated state to enforce ordering — requiring `.from()` before `.build()` is available:

```ts playground
type HasFrom = { from: true }
type HasSelect = { select: true }

class StrictQuery<State = {}> {
  private _table = ''
  private _cols: string[] = []

  from(table: string): StrictQuery<State & HasFrom> {
    this._table = table
    return this as unknown as StrictQuery<State & HasFrom>
  }

  select(...cols: string[]): StrictQuery<State & HasSelect> {
    this._cols = cols
    return this as unknown as StrictQuery<State & HasSelect>
  }

  // 'build' only available when BOTH HasFrom and HasSelect are in State:
  build(this: StrictQuery<State & HasFrom & HasSelect>): string {
    return `SELECT ${this._cols.join(', ')} FROM ${this._table}`
  }
}

const q = new StrictQuery()
  .from('users')
  .select('id', 'name')
  .build()

// Without .from(): new StrictQuery().select('id').build()  ← type error!
console.log(q)
```

## Real-world builder libraries

```ts
// Kysely — type-safe SQL query builder (static example):
//
// const result = await db
//   .selectFrom('person')
//   .select(['id', 'name'])
//   .where('age', '>', 18)
//   .execute()
//
// result: { id: number; name: string }[]
// TypeScript knows the exact shape from the .select() call.
```

Drizzle ORM uses the same pattern. Zod chains (`.min().email().transform()`) are also a builder — each method returns a new schema with a refined type.

## Where you'll see this in real apps

- **Kysely** — a TypeScript-first SQL query builder; every `select`, `where`, `join` call is a builder step that refines the result type.
- **Drizzle ORM** — Drizzle's query API narrows the result type based on the `.select()` columns specified.
- **Zod** — every schema method (`.min()`, `.email()`, `.optional()`, `.transform()`) returns a new schema type; the full chain is a builder.
- **AWS CDK** — construct props are builder-like: required fields must be specified before the construct compiles.
- **`ts-morph`** — the TypeScript code-mod library uses a builder for `SourceFile`, `ClassDeclaration`, and other AST nodes.

## Recap

- Generic state accumulation: each builder method returns `Builder<State & NewThing>`, growing the type with each call.
- `this` return type preserves the concrete subclass type through a chain.
- You can enforce call ordering by requiring specific type brands in the `this` parameter of certain methods.
- Kysely and Drizzle are the canonical real-world examples: the query's result type depends on which `.select()` columns were specified.
- The builder pattern is the answer to "how do I make the type of the result depend on what the user called?"
// Placeholder — content coming soon.
console.log('coming soon')
```

## Where you'll see this in real apps

- Fluent API query builders (Prisma, Knex, Drizzle).
- Configuration builders with type-safe chaining.
- Test fixture builders.
- Schema builders (Zod, Yup).

## Recap

- Coming soon.
