import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/09-builder-pattern',
  questions: [
    {
      kind: 'type-eval',
      id: 't4-bp-1',
      prompt: 'What is the type of `result` after these builder calls?',
      code: `class Builder<S extends object> {
  set<K extends string, V>(k: K, v: V): Builder<S & Record<K, V>> {
    return this as unknown as Builder<S & Record<K, V>>
  }
  build(): S { return {} as S }
}
const result = new Builder<{}>().set('x', 1).set('y', 'hi').build()`,
      choices: [
        `{}`,
        `{ x: number } & { y: string }`,
        `Record<string, unknown>`,
        `{ x: 1; y: 'hi' }`,
      ],
      answer: 1,
      explanation:
        'Each `.set()` call extends the state type. Starting from `{}`, `.set("x", 1)` produces `Builder<{} & { x: number }>` and `.set("y", "hi")` produces `Builder<{} & { x: number } & { y: string }>`. `.build()` returns the accumulated `S`.',
    },
    {
      kind: 'mc',
      id: 't4-bp-2',
      prompt: 'What is the advantage of using `this` as the return type of a builder method instead of the base class type?',
      choices: [
        '`this` is faster to resolve than a concrete class name',
        'It preserves the concrete subclass type through the chain, so subclass methods remain available after calling a base class method',
        '`this` enables the builder to accumulate generic state',
        '`this` prevents the builder from being used in non-chaining contexts',
      ],
      answer: 1,
      explanation:
        'If `BaseBuilder.set()` returns `BaseBuilder`, calling `.set()` on a `SpecialBuilder` instance would give back a `BaseBuilder` — and the subclass\'s methods would be lost. With `this` return type, the type stays as `SpecialBuilder` through the chain.',
    },
    {
      kind: 'mc',
      id: 't4-bp-3',
      prompt: 'In a `Query<Table, Selected>` builder where `Selected` accumulates selected column keys, what is `Selected` after `.select("id", "name")`?',
      choices: [
        `'id' | 'name'`,
        `['id', 'name']`,
        `{ id: unknown; name: unknown }`,
        `keyof Table`,
      ],
      answer: 0,
      explanation:
        'The builder accumulates selected keys as a union in the `Selected` type parameter. Each `.select()` call returns `Query<Table, Selected | K>` where `K` is the union of the newly selected keys. After `.select("id", "name")`, `Selected` is `"id" | "name"`.',
    },
    {
      kind: 'tf',
      id: 't4-bp-4',
      prompt: 'You can enforce that a builder method is only callable after other specific methods by putting type constraints on the `this` parameter.',
      answer: true,
      explanation:
        'A method like `build(this: Builder<State & HasFrom & HasSelect>)` uses the `this` parameter type as a constraint. TypeScript will only allow calling `.build()` when the builder\'s generic state includes both `HasFrom` and `HasSelect`. Calling it on a builder without those brands is a compile error.',
    },
    {
      kind: 'mc',
      id: 't4-bp-5',
      prompt: 'In Kysely, how does `db.selectFrom("person").select(["id", "name"]).execute()` know to return `{ id: ...; name: ... }[]` and not the full Person row?',
      choices: [
        'Kysely inspects the database schema at runtime and narrows the result',
        'The `.select()` method is generic and accumulates the selected keys as a type parameter, which flows into the return type of `.execute()`',
        'Kysely generates TypeScript types from the SQL query string at build time',
        'TypeScript automatically removes unselected fields from database return types',
      ],
      answer: 1,
      explanation:
        'Kysely\'s query builder uses the same generic state accumulation pattern: `.select(["id", "name"])` returns a `SelectQueryBuilder<DB, "person", { id: ...; name: ... }>` with the result type as a type parameter. `.execute()` reads that parameter and returns it as the result type.',
    },
  ],
}
