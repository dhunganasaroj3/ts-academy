import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [
  {
    id: 'tier4/03-decorators/ex1',
    lessonId: 'tier4/03-decorators',
    title: 'Write a memoize method decorator',
    difficulty: 'hard',
    instructions: `Implement a \`memoize\` method decorator that caches the result of a method by serialising its arguments with \`JSON.stringify\`.

Rules:
- The decorator must return a wrapper function.
- On the first call for a given argument set, call the original method and store the result.
- On subsequent calls with the same arguments, return the cached result without calling the original.
- Use a \`Map<string, unknown>\` as the cache.

The starter code has the decorator signature; fill in the body.`,
    starterCode: `function memoize(
  target: (this: unknown, ...args: unknown[]) => unknown,
  _ctx: ClassMethodDecoratorContext,
) {
  // TODO: return a wrapper that caches results keyed by JSON.stringify(args)
}

class MathService {
  callCount = 0

  @memoize
  expensiveSquare(n: number): number {
    this.callCount++
    return n * n
  }
}
`,
    testCode: `
const svc = new MathService()

// First call — runs the real method.
const r1 = svc.expensiveSquare(4)
// Second call — should hit the cache, NOT increment callCount.
const r2 = svc.expensiveSquare(4)
// Third call with different arg — cache miss, runs real method again.
const r3 = svc.expensiveSquare(5)

if (r1 !== 16) throw new Error('r1 should be 16')
if (r2 !== 16) throw new Error('r2 should be 16')
if (r3 !== 25) throw new Error('r3 should be 25')
if (svc.callCount !== 2) throw new Error(\`Expected callCount 2, got \${svc.callCount}\`)

type _cases = [
  Expect<Equal<typeof r1, number>>,
]
`,
    hints: [
      'Create a `const cache = new Map<string, unknown>()` inside the decorator, before returning the wrapper.',
      'The wrapper function should: `const key = JSON.stringify(args)` then check `cache.has(key)` before calling the original.',
      `\`\`\`ts
const cache = new Map<string, unknown>()
return function (this: unknown, ...args: unknown[]) {
  const key = JSON.stringify(args)
  if (cache.has(key)) return cache.get(key)
  const result = target.apply(this, args)
  cache.set(key, result)
  return result
}
\`\`\``,
    ],
    solution: `function memoize(
  target: (this: unknown, ...args: unknown[]) => unknown,
  _ctx: ClassMethodDecoratorContext,
) {
  const cache = new Map<string, unknown>()
  return function (this: unknown, ...args: unknown[]) {
    const key = JSON.stringify(args)
    if (cache.has(key)) return cache.get(key)
    const result = target.apply(this, args)
    cache.set(key, result)
    return result
  }
}

class MathService {
  callCount = 0

  @memoize
  expensiveSquare(n: number): number {
    this.callCount++
    return n * n
  }
}
`,
  },
]
