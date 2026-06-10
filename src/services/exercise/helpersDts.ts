/**
 * Ambient type-assertion helpers, registered as a Monaco extra lib so every
 * playground/exercise model can use them without imports — the same helpers
 * the type-challenges repo uses.
 *
 * `Equal` is the canonical exact-equality check: two function types are
 * mutually assignable only when their conditional-type branches resolve
 * identically, which distinguishes `any`, optional modifiers and readonly.
 */
export const EXERCISE_HELPERS_DTS = `
/** Compile-time assertion: only accepts \`true\`. */
declare type Expect<T extends true> = T

/** Exact type equality (distinguishes any, readonly, optionality). */
declare type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2)
    ? true
    : false

declare type NotEqual<X, Y> = Equal<X, Y> extends true ? false : true

declare type IsAny<T> = 0 extends 1 & T ? true : false

declare type IsNever<T> = [T] extends [never] ? true : false

declare type IsTrue<T extends true> = T
declare type IsFalse<T extends false> = T
`
