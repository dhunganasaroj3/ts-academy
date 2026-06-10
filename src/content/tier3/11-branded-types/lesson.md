# Branded & Nominal Types

TypeScript uses **structural typing**: if two types have the same shape, they're interchangeable. This is usually great, but sometimes you want two things that look the same to be *treated differently* — a `UserId` and a `ProductId` are both strings, but accidentally swapping them causes real bugs. **Branded types** solve this.

```ts playground
// Without branding: just strings — easy to mix up
function getUser(userId: string) { return { id: userId } }
function getProduct(productId: string) { return { id: productId } }

const userId = 'user-123'
const productId = 'prod-456'

// TypeScript is fine with this — both are string:
getUser(productId)    // ❌ logical bug, but no compile error!

console.log('both are strings — TypeScript cannot tell them apart')
```

## The brand pattern

Add a phantom property that only exists at the type level:

```ts playground
type UserId    = string & { readonly __brand: 'UserId' }
type ProductId = string & { readonly __brand: 'ProductId' }

// Constructor functions create the branded value
function makeUserId(s: string): UserId       { return s as UserId }
function makeProductId(s: string): ProductId { return s as ProductId }

declare function getUser(id: UserId): { name: string }
declare function getProduct(id: ProductId): { title: string }

const userId    = makeUserId('user-123')
const productId = makeProductId('prod-456')

getUser(userId)          // ✅
// getUser(productId)    // ❌ uncomment — ProductId is not UserId
// getUser('user-123')   // ❌ raw string is not UserId

console.log('the brand is only in the type system — runtime is just a string')
```

The `__brand` property doesn't exist at runtime. The `as UserId` in the constructor is the only place you need to use a type assertion — it's the "trust boundary."

## A generic Brand helper

```ts playground
type Brand<T, B extends string> = T & { readonly __brand: B }

type UserId    = Brand<string, 'UserId'>
type ProductId = Brand<string, 'ProductId'>
type OrderId   = Brand<string, 'OrderId'>
type Dollars   = Brand<number, 'Dollars'>
type Euros     = Brand<number, 'Euros'>

// Prevent currency mixups:
declare function addToTotal(cart: Dollars, item: Dollars): Dollars
declare const price: Dollars
declare const euroPrice: Euros

// addToTotal(price, euroPrice)  // ❌ Euros is not Dollars

console.log('Brand<T, B> is the reusable recipe')
```

## Validated Email — brand on construction

A good pattern is to brand values at the validation boundary:

```ts playground
type Email = Brand<string, 'Email'>

function parseEmail(raw: string): Email {
  if (!raw.includes('@')) throw new Error(`Invalid email: ${raw}`)
  return raw as Email
}

declare function sendWelcome(to: Email): void

const email = parseEmail('alice@example.com')
sendWelcome(email)  // ✅ — validated before it entered the type system

// sendWelcome('alice@example.com')  // ❌ raw string rejected

console.log(email)
```

The brand guarantees: "this string has been through `parseEmail`." Any function accepting `Email` can trust it's valid.

## How Zod brands relate

Zod has a `.brand<B>()` method that adds the same phantom property to its inferred types:

```ts
import { z } from 'zod'
const UserIdSchema = z.string().uuid().brand<'UserId'>()
type UserId = z.infer<typeof UserIdSchema>
// string & { [BRAND]: 'UserId' }
```

Zod handles the validation and branding in one step.

## The ergonomic cost

Brands add friction. You must call constructor functions everywhere, and branded values don't autocomplete as raw strings. Weigh the cost against the bug risk:

- **High risk, worth it:** user IDs, money amounts, validated inputs (email, URL), database row IDs.
- **Low risk, skip it:** internal counters, display strings, non-critical identifiers.

## Where you'll see this in real apps

- **Database IDs** — every table has its own branded ID type (`UserId`, `PostId`, `CommentId`) in codebases that pass IDs through many layers.
- **Currency / money** — preventing accidental addition of USD and EUR amounts; financial applications brand every monetary value.
- **Validated strings** — `Email`, `Url`, `NonEmptyString`, `Slug` — values that have been through a parsing/validation step.
- **Zod `.brand()`** — when using Zod for API validation, branded output types ensure only schema-validated values flow through.
- **Unit types** — seconds vs milliseconds, meters vs feet — branding prevents unit-mismatch bugs in physics or measurement code.

## Recap

- TypeScript's structural typing can't distinguish two `string` types — branding adds a phantom property to create *nominal* differentiation.
- The pattern is `type UserId = string & { readonly __brand: 'UserId' }` — the brand property doesn't exist at runtime.
- Constructor functions (`makeUserId`) are the only place you use `as UserId` — they are the trust boundary.
- A generic `Brand<T, B>` helper avoids repeating the intersection pattern.
- Brand everything at the validation boundary; functions accepting branded types can trust the invariant.
