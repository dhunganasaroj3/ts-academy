# Assertions & Non-null

Sometimes TypeScript's inferred type is too wide and you know something the compiler doesn't. Assertions and non-null assertions let you tell the compiler "trust me here." This lesson covers what they can and cannot do — and the safer alternatives you should reach for first.

## `as` — type assertions

`as` overrides the type TypeScript inferred for an expression. You're making a promise to the compiler:

```ts playground
// DOM query returns HTMLElement | null — we know the div exists:
const el = document.querySelector('.hero') as HTMLElement
el.style.color = 'red'   // no error: TypeScript trusts your assertion

// Useful for API responses before you've built a full type guard:
const raw = JSON.parse('{"id":1,"name":"Alice"}') as { id: number; name: string }
console.log(raw.name)
```

**What `as` cannot do** — TypeScript requires some overlap between the current type and the asserted type. You cannot `as` a completely unrelated type (use `as unknown as T` for that, which is almost always a red flag):

```ts playground
const n = 42
// const s = n as string   // ❌ number has insufficient overlap with string

// The escape hatch (use with extreme caution):
const s = n as unknown as string
console.log(typeof s, s)  // 'number' 42 — you lied to TypeScript!
```

**Angle-bracket form** — `<Type>value` is the older syntax. It's equivalent to `value as Type` but conflicts with JSX, so it's avoided in React codebases.

## Non-null assertion `!`

The postfix `!` tells TypeScript "I guarantee this is not `null` or `undefined`":

```ts playground
// getElementById returns HTMLElement | null:
const button = document.getElementById('submit')!
button.addEventListener('click', () => console.log('clicked'))

// Same for optional chaining results:
const users = [{ name: 'Alice' }, null]
const first = users[0]!   // strip null from the union
console.log(first.name)
```

`!` is a runtime promise — if you're wrong, you'll get a `TypeError: Cannot read properties of null` in production. Use it only when you are certain the value exists.

## `as const` — deep literal freeze

`as const` is the safe, useful assertion. It tells TypeScript to infer the most specific possible type for the entire expression — literals stay literal, arrays become `readonly` tuples, and objects become `readonly` with literal-typed properties:

```ts playground
// Without as const:
const palette = {
  primary: '#1DA1F2',
  accent:  '#F45D48',
}
// palette.primary is string — widened

// With as const:
const theme = {
  primary: '#1DA1F2',
  accent:  '#F45D48',
  sizes: [4, 8, 16, 32],
} as const
// theme.primary is '#1DA1F2'  — literal
// theme.sizes is readonly [4, 8, 16, 32]  — readonly tuple

// Hover to compare types:
console.log(theme.primary, theme.sizes[0])
```

This is the canonical way to define typed constants, route tables, icon name lists, and config objects that should never be mutated.

## Why assertions are promises you make to the compiler

The type system can verify `as const` (it only narrows, never lies). But `as SomeType` and `!` are unverified claims — TypeScript will not check them at runtime. Every `!` and every `as` is a potential runtime error waiting to happen if your assumption was wrong.

**Safer alternatives in order of preference:**

1. **Narrow with control flow** — `if (el !== null) { el.style... }` is always safe.
2. **Optional chaining** — `el?.style.color = 'red'` (doesn't work on assignment, but for reads it's safe).
3. **Type guards** — `if (el instanceof HTMLElement) { ... }` narrows perfectly.
4. **`as`** — last resort when you truly cannot narrow, e.g., on a return value from a poorly-typed external library.

## Where you'll see this in real apps

- **DOM queries** — `document.getElementById('app')!` in framework bootstrapping (Vite's `main.ts` does this); the element is guaranteed to exist but TypeScript can't know that.
- **Test fixtures** — `as` is common in test setup when constructing mock objects that don't satisfy a full type.
- **`as const` route tables** — Next.js, React Router, and tRPC use `as const` objects or arrays to derive typed route names and parameter lists.
- **`as const` for icon/token dictionaries** — design systems export `as const` maps so every token name is a literal type.
- **Type assertion functions** — instead of `as`, libraries often provide `assertIsError(err)` which uses `asserts err is Error` (covered in the type guards lesson).

## Recap

- `as T` overrides the inferred type — you're making a promise the compiler can't verify.
- `!` removes `null | undefined` — it's a runtime promise; if wrong, you get a `TypeError`.
- Both `as` and `!` are dangerous: prefer narrowing with `if`, `instanceof`, or type guards.
- `as const` is the safe, recommended form: it narrows (never widens), making every literal stay literal and every property `readonly`.
