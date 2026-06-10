# Why TypeScript?

In JavaScript, nothing stops you from calling `user.naem` when you meant `user.name`. The program runs, returns `undefined`, and you spend twenty minutes with `console.log` before finding the typo. TypeScript catches that the moment you type it — before you ever run the code.

TypeScript is a **superset of JavaScript**. Every valid JavaScript file is already valid TypeScript. You add type annotations where you want them and TypeScript's compiler — or your editor — checks your work. The types are stripped before the code runs, so browsers and Node.js never see them; they receive the same JavaScript they always would.

## The three wins

### 1. Bugs at compile time

The most iconic JavaScript bug: a typo on a property name silently returns `undefined` instead of a value. Here it is side by side:

```ts playground
// Classic silent JS bug, now caught by TypeScript.
// Hover the red squiggle on 'naem' — TS tells you exactly what's wrong.

interface User {
  name: string
  email: string
}

function greet(user: User): string {
  return `Hello, ${user.naem}!`  // ← typo: should be user.name
}

const alice: User = { name: 'Alice', email: 'alice@example.com' }
console.log(greet(alice))
// Fix the typo above, then hit Run to see it work.
```

Without the `User` interface, JavaScript returns `"Hello, undefined!"` at runtime. TypeScript turns that into a compile-time error you see immediately in your editor.

### 2. Autocomplete and self-documentation

When TypeScript knows the shape of an object, your editor offers autocomplete for every valid property and method. You don't need to memorise every field of a complex API response — hover or press Ctrl+Space and TypeScript shows you. The types *are* the documentation, kept in sync automatically.

```ts playground
interface Product {
  id: number
  name: string
  priceInCents: number
  inStock: boolean
}

function formatPrice(product: Product): string {
  // Try deleting 'priceInCents' and retyping 'product.' — autocomplete shows every field.
  const dollars = product.priceInCents / 100
  return `$${dollars.toFixed(2)}`
}

const widget: Product = { id: 1, name: 'Widget', priceInCents: 1999, inStock: true }
console.log(formatPrice(widget))
```

### 3. Refactor safety

In JavaScript, renaming a function or changing the shape of an object means grepping through files and hoping you found every callsite. In TypeScript, rename a property in one place and the compiler immediately lists every file that broke. Large-scale refactors go from risky to routine.

```ts playground
// Rename a function parameter and watch TypeScript surface every breakage.
function calculateDiscount(originalPrice: number, discountPercent: number): number {
  return originalPrice * (1 - discountPercent / 100)
}

// If you rename 'originalPrice' to 'basePrice' in the signature,
// every call below would instantly show an error (if you used named params).
console.log(calculateDiscount(100, 20))  // → 80
console.log(calculateDiscount(250, 10))  // → 225
```

## TypeScript inference: you don't annotate everything

TypeScript infers types from context. You don't write types on every variable — TypeScript figures them out:

```ts playground
// No annotations needed — TypeScript infers everything correctly.
const count = 42            // TypeScript knows: number
const greeting = 'hello'    // TypeScript knows: string
const isActive = true       // TypeScript knows: boolean

const double = (n: number) => n * 2
const result = double(count)   // TypeScript knows result is number

// Hover any variable to confirm TypeScript's inferred type.
console.log(count, greeting, isActive, result)
```

Annotations are most useful at the boundaries: function parameters, return types, and the shapes of objects you pass around. Inside function bodies, inference handles the rest.

## Gradual adoption

Because TypeScript is a superset of JavaScript, you can adopt it incrementally. Start with `.js` files, rename one to `.ts`, fix the errors, and move on. You can even set `"checkJs": true` in `tsconfig.json` to get TypeScript checking in plain `.js` files without renaming anything.

Real projects migrate at their own pace — some files can stay loose (with `// @ts-ignore` or by staying as `.js`) while critical paths get strict type coverage. You control how strict TypeScript is per file, per folder, or for the whole project.

## Where you'll see this in real apps

- **React / Next.js** — virtually every new project starts as TypeScript; components are typed with `React.FC<Props>` or explicit prop interfaces, and hooks return typed values.
- **API clients and SDKs** — libraries like Axios, the Stripe SDK and the AWS SDK ship TypeScript definitions; your editor shows every available method and its arguments.
- **Node backends (Express, Fastify, NestJS)** — request and response objects are typed; a handler that returns the wrong shape fails to compile before deployment.
- **Monorepos (Turborepo, Nx)** — shared packages export TypeScript types so all apps in the repo get the same checked interfaces.
- **Open-source libraries** — most modern npm packages either ship `.d.ts` declaration files or have `@types/` packages; TypeScript projects consume them with zero extra work.
- **CI pipelines** — `tsc --noEmit` runs as a gate in GitHub Actions or similar; a type error blocks the merge before any reviewer even looks at the code.

## Recap

- TypeScript is JavaScript with optional type annotations — every `.js` file is already valid `.ts`.
- The compiler catches typos, wrong types, and mismatched shapes before the code runs.
- Autocomplete and inline documentation are powered by the same type information.
- Renaming and refactoring are safe because TypeScript tracks every usage.
- Adoption is gradual — you can add types to one file at a time.
