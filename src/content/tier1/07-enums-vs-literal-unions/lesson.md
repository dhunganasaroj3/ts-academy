# Enums vs Literal Unions

TypeScript offers two main ways to express "one of a known set of values": enums and literal unions. They both solve the same problem, but they have very different tradeoffs. Modern TypeScript style usually reaches for literal unions first — here's why.

## Numeric enums

The classic enum from languages like Java or C#:

```ts playground
enum Direction {
  Up,     // 0
  Down,   // 1
  Left,   // 2
  Right,  // 3
}

const move = Direction.Up
console.log(move)                // 0 at runtime
console.log(Direction[0])        // 'Up' — reverse mapping!
console.log(Direction.Left === 2) // true
```

Numeric enums compile to a JavaScript object with both forward (`Up → 0`) and reverse (`0 → "Up"`) mappings. That reverse mapping is sometimes useful, but it also means the compiled output includes more code than you might expect.

## String enums

String enums are much more debuggable — the value at runtime is the human-readable string:

```ts playground
enum Status {
  Pending  = 'pending',
  Active   = 'active',
  Inactive = 'inactive',
}

function describe(s: Status): string {
  return `User is ${s}`   // runtime value is 'pending', 'active', etc.
}

console.log(describe(Status.Pending))  // 'User is pending'
```

String enums do NOT generate the reverse mapping, so they compile more cleanly. But they still exist as objects in the compiled JavaScript.

## `const enum` (mention)

`const enum` inlines the numeric values at compile time, producing zero runtime overhead. However, it does not work with `isolatedModules` (which Vite and esbuild require) so most modern projects avoid it:

```ts
const enum HttpCode { Ok = 200, NotFound = 404 }
// Compiles to: const code = 200  — the enum object vanishes
const code = HttpCode.Ok
```

## Why modern TS style usually prefers literal unions

A literal union — `type Status = 'pending' | 'active' | 'inactive'` — has big advantages over enums:

```ts playground
// Literal union: zero runtime footprint, no import needed
type OrderStatus = 'draft' | 'placed' | 'shipped' | 'delivered'

function trackOrder(status: OrderStatus): string {
  switch (status) {
    case 'draft':     return 'Order in cart'
    case 'placed':    return 'Order confirmed'
    case 'shipped':   return 'On the way!'
    case 'delivered': return 'Enjoy!'
  }
}

// No import of an enum object required — just use the string.
console.log(trackOrder('shipped'))
```

Advantages of literal unions:
1. **Erasure** — the type disappears at compile time; no runtime cost.
2. **Bundle size** — no extra object in the JS bundle.
3. **Structural compatibility** — a `string` `'pending'` from an API response is assignable directly without import gymnastics.
4. **Easier to extend** — just add another string to the union.

## `as const` objects — the best of both worlds

When you want the enum-style dot access (`Status.Pending`) with the literal-union erasure benefit, use an `as const` object:

```ts playground
const Role = {
  Admin:  'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const

// Derive the union type from the object values:
type Role = typeof Role[keyof typeof Role]
// 'admin' | 'editor' | 'viewer'

function checkRole(role: Role) {
  console.log(`Role: ${role}`)
}

checkRole(Role.Admin)   // dot access like an enum
checkRole('editor')     // or pass the string directly — both work
```

This is the pattern Zod, tRPC, and many modern libraries use internally.

## When enums still make sense

- **Legacy codebases** that already use enums extensively — consistency beats purity.
- **Numeric enums** for bit flags (permissions, OS status codes) where arithmetic on the values matters.
- **Interop with code generators** (Protobuf, gRPC, Prisma) that emit TypeScript enums.

## Where you'll see this in real apps

- **Status codes** — API state machines (`'idle' | 'loading' | 'success' | 'error'`) almost universally use literal unions in modern React code.
- **Role systems** — authorization checks compare against a literal union or `as const` object; the string values match what the backend sends in JWTs.
- **Feature flags** — `type Flag = 'dark-mode' | 'new-checkout' | 'beta-nav'` is typed as a literal union; the flag names must match the server's registry.
- **Redux / Zustand action types** — `type: 'cart/add'` literal strings are the standard; `@reduxjs/toolkit` builds on this heavily.
- **Prisma generated types** — Prisma emits TypeScript `enum` blocks for database enums, so you will see real enum usage in the DB layer even in modern stacks.

## Recap

- Numeric enums map names to numbers (with reverse mapping); string enums are more readable.
- `const enum` inlines values but breaks `isolatedModules` — avoid in Vite projects.
- Literal unions are preferred in modern TypeScript: zero runtime cost, structural compatibility, no import needed.
- `as const` objects give dot-access syntax with the erasure benefit of literal unions.
- Enums still make sense in legacy code, numeric bit flags, and generated code.
