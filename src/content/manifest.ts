/**
 * Single source of truth for the curriculum. Every lesson folder under
 * src/content/<tierId>/<slug>/ must have exactly one row here, and vice versa
 * (enforced by scripts/validate-content.mjs).
 */
import type { LessonMeta, TierInfo } from '../types/lesson'

export const TIERS: TierInfo[] = [
  { id: 'tier0', num: 0, title: 'Setup & Mindset', subtitle: 'Why TypeScript exists and how it runs' },
  { id: 'tier1', num: 1, title: 'Beginner', subtitle: 'The core type vocabulary' },
  { id: 'tier2', num: 2, title: 'Intermediate', subtitle: 'Unions, narrowing, generics & utility types' },
  { id: 'tier3', num: 3, title: 'Advanced', subtitle: 'Type-level programming' },
  { id: 'tier4', num: 4, title: 'Expert', subtitle: 'Real-world patterns & ecosystem' },
]

function lesson(
  tierId: string,
  slug: string,
  title: string,
  minutes: number,
  realWorldTags: string[],
): LessonMeta {
  return { id: `${tierId}/${slug}`, slug, tierId, title, minutes, realWorldTags }
}

export const LESSONS: LessonMeta[] = [
  // ── Tier 0 — Setup & Mindset ──────────────────────────────────────────────
  lesson('tier0', '01-why-typescript', 'Why TypeScript?', 15, ['bug prevention', 'IDE autocomplete', 'refactoring safety']),
  lesson('tier0', '02-type-erasure', 'Types Disappear at Runtime', 15, ['build pipelines', 'runtime validation boundaries']),
  lesson('tier0', '03-tsconfig-anatomy', 'tsconfig.json Anatomy', 20, ['project setup', 'strictness levels', 'CI builds']),
  lesson('tier0', '04-tooling', 'The TypeScript Toolchain', 15, ['tsc', 'Vite/esbuild', 'editor integration']),

  // ── Tier 1 — Beginner ─────────────────────────────────────────────────────
  lesson('tier1', '01-primitives-and-inference', 'Primitives & Type Inference', 20, ['form values', 'API fields', 'config objects']),
  lesson('tier1', '02-any-unknown-never-void', 'any, unknown, never, void', 25, ['catch blocks', 'JSON parsing', 'event handlers']),
  lesson('tier1', '03-literal-types', 'Literal Types', 15, ['HTTP methods', 'status strings', 'icon names']),
  lesson('tier1', '04-type-vs-interface', 'type vs interface', 20, ['React props', 'API contracts', 'library typings']),
  lesson('tier1', '05-arrays-and-tuples', 'Arrays & Tuples', 20, ['useState returns', 'CSV rows', 'coordinates']),
  lesson('tier1', '06-objects-optional-readonly', 'Objects, Optional & Readonly', 20, ['API payloads', 'immutable config', 'partial updates']),
  lesson('tier1', '07-enums-vs-literal-unions', 'Enums vs Literal Unions', 20, ['status codes', 'role systems', 'feature flags']),
  lesson('tier1', '08-functions', 'Typing Functions', 25, ['callbacks', 'event handlers', 'overloaded APIs']),
  lesson('tier1', '09-assertions-and-non-null', 'Assertions & Non-null', 15, ['DOM queries', 'test fixtures', 'as const']),
  lesson('tier1', '10-structural-typing', 'Structural Typing', 20, ['duck typing', 'excess property checks', 'API compatibility']),

  // ── Tier 2 — Intermediate ─────────────────────────────────────────────────
  lesson('tier2', '01-unions-and-intersections', 'Unions & Intersections', 20, ['nullable fields', 'multi-format inputs', 'mixin props']),
  lesson('tier2', '02-discriminated-unions', 'Discriminated Unions', 30, ['API request states', 'Redux actions', 'state machines']),
  lesson('tier2', '03-narrowing', 'Type Narrowing', 25, ['runtime checks', 'conditional rendering', 'input validation']),
  lesson('tier2', '04-type-guards-and-assertion-functions', 'Type Guards & Assertion Functions', 25, ['API response checks', 'invariant helpers', 'middleware']),
  lesson('tier2', '05-generics-basics', 'Generics I — Basics', 30, ['useQuery<T>', 'ApiResponse<T>', 'collection helpers']),
  lesson('tier2', '06-generics-constraints-defaults', 'Generics II — Constraints & Defaults', 25, ['typed object access', 'repository pattern', 'component props']),
  lesson('tier2', '07-keyof-typeof-indexed-access', 'keyof, typeof & Indexed Access', 25, ['config-driven types', 'pick/omit helpers', 'deriving from data']),
  lesson('tier2', '08-utility-types-objects', 'Utility Types I — Object Shapers', 25, ['PATCH payloads', 'form state', 'lookup maps']),
  lesson('tier2', '09-utility-types-unions-functions', 'Utility Types II — Unions & Functions', 25, ['wrapping functions', 'async results', 'filtering unions']),
  lesson('tier2', '10-classes', 'Classes in TypeScript', 25, ['services', 'dependency injection', 'domain models']),
  lesson('tier2', '11-modules-and-import-type', 'Modules & import type', 20, ['tree shaking', 'circular imports', 'isolatedModules']),
  lesson('tier2', '12-declaration-files', 'Declaration Files (.d.ts)', 20, ['@types packages', 'untyped libraries', 'global scripts']),
  lesson('tier2', '13-strict-flags', 'Strict Flags Deep-Dive', 25, ['migration strategy', 'null safety', 'CI gates']),
  lesson('tier2', '14-error-handling', 'Typed Error Handling', 25, ['unknown in catch', 'Result types', 'API error shapes']),

  // ── Tier 3 — Advanced ─────────────────────────────────────────────────────
  lesson('tier3', '01-conditional-types', 'Conditional Types', 30, ['library utility types', 'conditional props', 'API shaping']),
  lesson('tier3', '02-distributive-conditionals', 'Distributive Conditional Types', 25, ['filtering unions', 'per-member transforms']),
  lesson('tier3', '03-infer', 'The infer Keyword', 30, ['unwrapping Promises', 'extracting params', 'custom ReturnType']),
  lesson('tier3', '04-mapped-types', 'Mapped Types', 30, ['form state from models', 'DTO transforms', 'permission maps']),
  lesson('tier3', '05-key-remapping', 'Key Remapping with as', 25, ['getter generation', 'event maps', 'renaming API fields']),
  lesson('tier3', '06-template-literal-types', 'Template Literal Types', 30, ['typed routes', 'event names', 'CSS variables']),
  lesson('tier3', '07-recursive-types', 'Recursive Types', 25, ['JSON values', 'DeepPartial', 'tree structures']),
  lesson('tier3', '08-variadic-tuples', 'Variadic Tuple Types', 25, ['typed function composition', 'argument splicing']),
  lesson('tier3', '09-const-type-params-as-const', 'as const & const Type Params', 20, ['literal inference', 'config tuples', 'route tables']),
  lesson('tier3', '10-satisfies', 'The satisfies Operator', 20, ['validated configs', 'theme palettes', 'route maps']),
  lesson('tier3', '11-branded-types', 'Branded & Nominal Types', 25, ['UserId vs ProductId', 'validated email', 'currency units']),
  lesson('tier3', '12-exhaustiveness-and-variance', 'Exhaustiveness & Variance', 30, ['never checks in switches', 'callback assignability']),

  // ── Tier 4 — Expert ───────────────────────────────────────────────────────
  lesson('tier4', '01-declaration-merging', 'Declaration Merging', 25, ['extending Express Request', 'plugin systems']),
  lesson('tier4', '02-module-augmentation', 'Module & Global Augmentation', 25, ['NextAuth session', 'typed process.env', 'window globals']),
  lesson('tier4', '03-decorators', 'Decorators', 30, ['NestJS routes', 'class-validator', 'Angular DI']),
  lesson('tier4', '04-react-generics-patterns', 'React + Generics Patterns', 35, ['generic Table', 'typed Select', 'forwardRef']),
  lesson('tier4', '05-zod-and-zinfer', 'Zod & z.infer', 30, ['API validation', 'form schemas', 'env parsing']),
  lesson('tier4', '06-trpc-prisma-type-flow', 'End-to-End Types: tRPC & Prisma', 25, ['full-stack inference', 'generated DB types']),
  lesson('tier4', '07-monorepo-tsconfig', 'Monorepo tsconfig Strategies', 25, ['project references', 'shared packages', 'CI builds']),
  lesson('tier4', '08-type-performance', 'Type-Level Performance', 20, ['slow IDE fixes', 'wide unions', 'interface vs type']),
  lesson('tier4', '09-builder-pattern', 'Type-Safe Builder Pattern', 30, ['fluent APIs', 'query builders', 'chained config']),
  lesson('tier4', '10-type-testing', 'Testing Your Types', 20, ['expectTypeOf', 'library CI', 'regression guards']),
]

export function lessonsForTier(tierId: string): LessonMeta[] {
  return LESSONS.filter((l) => l.tierId === tierId)
}

export function getLesson(tierId: string, slug: string): LessonMeta | undefined {
  return LESSONS.find((l) => l.tierId === tierId && l.slug === slug)
}

export function adjacentLessons(id: string): { prev?: LessonMeta; next?: LessonMeta } {
  const i = LESSONS.findIndex((l) => l.id === id)
  if (i === -1) return {}
  return { prev: LESSONS[i - 1], next: LESSONS[i + 1] }
}
