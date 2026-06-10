# Zod & z.infer

TypeScript's types exist only at compile time — they disappear completely at runtime (the type-erasure lesson explained why). This means you cannot use a TypeScript interface to validate data coming from an HTTP response, a form, or environment variables. Enter **Zod**: a schema library where you define your data shape once and get both the runtime validator and the TypeScript type from a single source of truth.

## The type-erasure payoff

Before Zod, the pattern was:
1. Write a TypeScript interface.
2. Write a separate runtime validator (or skip it and hope).
3. Keep them in sync manually.

With Zod, there's only step 1:

```ts playground npm
import { z } from 'zod'

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().min(0).optional(),
})

// The TypeScript type is DERIVED from the schema — no separate interface:
type User = z.infer<typeof UserSchema>
// { id: string; name: string; email: string; age?: number }

const raw = { id: 'abc', name: 'Alice', email: 'alice@example.com' }
const result = UserSchema.safeParse(raw)

console.log(result.success, result)
```

`z.infer<typeof UserSchema>` uses conditional types and mapped types internally to extract the TypeScript type from the Zod schema object. It's the same type you'd write manually — with zero chance of the type drifting from the validator.

## parse vs safeParse

Zod gives you two parsing modes:

```ts playground npm
import { z } from 'zod'

const AgeSchema = z.number().int().min(0).max(120)

// parse: THROWS a ZodError if validation fails
try {
  const age = AgeSchema.parse(-1)  // throws
  console.log(age)
} catch (e) {
  console.log('parse threw:', e instanceof Error ? e.message : e)
}

// safeParse: returns a discriminated union — never throws
const r1 = AgeSchema.safeParse(25)
const r2 = AgeSchema.safeParse(-1)

if (r1.success) {
  const age: number = r1.data  // data exists only when success is true
  console.log('valid age:', age)
}

if (!r2.success) {
  // error exists only when success is false — discriminated union!
  console.log('invalid:', r2.error.issues[0]?.message)
}
```

`safeParse` returns `{ success: true; data: T } | { success: false; error: ZodError }`. TypeScript narrows the union based on the `success` check — this is a discriminated union in the wild.

## Nested schemas and arrays

Zod schemas compose. Build complex schemas from simpler ones:

```ts playground npm
import { z } from 'zod'

const AddressSchema = z.object({
  street: z.string(),
  city: z.string(),
  zip: z.string().regex(/^\d{5}$/),
})

const OrderSchema = z.object({
  id: z.string(),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
    })
  ),
  shippingAddress: AddressSchema,
  status: z.enum(['pending', 'shipped', 'delivered']),
})

type Order = z.infer<typeof OrderSchema>

const raw = {
  id: 'ord-1',
  items: [{ productId: 'p1', quantity: 2 }],
  shippingAddress: { street: '123 Main St', city: 'Springfield', zip: '12345' },
  status: 'pending',
}

const result = OrderSchema.safeParse(raw)
console.log(result.success ? 'valid order' : result.error.issues)
```

## transform and brand

`transform` refines a value at parse time and changes the type:

```ts playground npm
import { z } from 'zod'

// Parse a date string and transform it into a Date object.
const DateSchema = z.string().datetime().transform(s => new Date(s))
type ParsedDate = z.infer<typeof DateSchema>  // Date

const result = DateSchema.safeParse('2024-03-15T10:30:00.000Z')
if (result.success) {
  const d: Date = result.data
  console.log('Date:', d.toISOString())
}

// Brand creates a nominal type — a string that's been validated as an email:
const EmailSchema = z.string().email().brand<'Email'>()
type Email = z.infer<typeof EmailSchema>

const email = EmailSchema.parse('alice@example.com')
// email is now of type 'string & { [symbol]: "Email" }'
// You cannot assign a plain string where Email is expected.
console.log('Branded email:', email)
```

## Typed env parsing

`t3-env` and similar libraries use Zod to validate `process.env` at startup. The pattern:

```ts playground npm
import { z } from 'zod'

const EnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.string().regex(/^\d+$/).transform(Number),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
})

type Env = z.infer<typeof EnvSchema>
// { DATABASE_URL: string; PORT: number; NODE_ENV: 'development' | 'production' | 'test' }

// Simulate process.env:
const fakeEnv = {
  DATABASE_URL: 'postgresql://localhost:5432/mydb',
  PORT: '3000',
  NODE_ENV: 'development',
}

const env = EnvSchema.parse(fakeEnv)
// env.PORT is now a number, not a string — transform ran at parse time.
console.log('PORT type:', typeof env.PORT, '| value:', env.PORT)
console.log('NODE_ENV:', env.NODE_ENV)
```

## Form validation

Zod pairs naturally with `react-hook-form` via the `@hookform/resolvers` package. The schema doubles as form validation:

```ts
// This pattern is standard in every react-hook-form + Zod project:
//
// const formSchema = z.object({
//   email: z.string().email('Invalid email'),
//   password: z.string().min(8, 'At least 8 characters'),
// })
//
// type FormData = z.infer<typeof formSchema>
//
// const { register, handleSubmit } = useForm<FormData>({
//   resolver: zodResolver(formSchema),
// })
```

`FormData` is inferred from the schema — the form fields, the resolver, and the submit handler all share the same type.

## Where you'll see this in real apps

- **API boundaries** — any request body or external API response should be validated with `safeParse` before use; the type is then guaranteed correct.
- **`t3-env`** — a popular package that wraps Zod for `process.env` validation, crashing at startup rather than at runtime if a variable is missing.
- **`react-hook-form` + `zodResolver`** — the standard form stack in 2024 Next.js apps.
- **tRPC** — router input/output schemas are Zod schemas; `z.infer` drives the type-safe client.
- **Prisma + Zod** — `zod-prisma-types` generates Zod schemas from your Prisma schema for API validation.

## Recap

- Zod schemas are the single source of truth: one definition produces both the runtime validator and the TypeScript type via `z.infer<typeof Schema>`.
- `parse` throws on failure; `safeParse` returns a discriminated union `{ success: true; data } | { success: false; error }`.
- Schemas compose — `z.object`, `z.array`, `z.enum`, `z.optional` all nest naturally.
- `transform` changes the type at parse time (string → Date, string → number); `brand` creates nominal types from valid values.
- This is the practical answer to the "types disappear at runtime" problem from the very first lesson.
