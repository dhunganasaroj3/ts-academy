/**
 * Forbidden pattern scanner for exercise user code.
 *
 * Strips comments and string/template literal *contents* (replacing them with
 * spaces so offsets stay consistent), then checks for disallowed patterns that
 * circumvent type checking.  @ts-ignore / @ts-nocheck / @ts-expect-error are
 * scanned in the RAW source since they live inside comments.
 */

export interface ForbiddenResult {
  ok: boolean
  violations: string[]
}

/**
 * Replace the *contents* of strings, template literal string parts and comments
 * with spaces so patterns inside those regions don't fire false positives.
 * Template expression interiors (${ ... }) are kept intact.
 */
function stripLiteralsAndComments(src: string): string {
  const chars = src.split('')
  let i = 0

  function blank(start: number, end: number) {
    for (let j = start; j < end; j++) {
      if (chars[j] !== '\n') chars[j] = ' '
    }
  }

  while (i < src.length) {
    const ch = src[i]

    // Line comment //
    if (ch === '/' && src[i + 1] === '/') {
      const start = i
      i += 2
      while (i < src.length && src[i] !== '\n') i++
      blank(start, i)
      continue
    }

    // Block comment /* ... */
    if (ch === '/' && src[i + 1] === '*') {
      const start = i
      i += 2
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++
      i += 2
      blank(start, i)
      continue
    }

    // Single-quoted string
    if (ch === "'") {
      const start = i
      i++
      while (i < src.length && src[i] !== "'" && src[i] !== '\n') {
        if (src[i] === '\\') i++ // skip escape
        i++
      }
      i++ // closing quote
      blank(start + 1, i - 1)
      continue
    }

    // Double-quoted string
    if (ch === '"') {
      const start = i
      i++
      while (i < src.length && src[i] !== '"' && src[i] !== '\n') {
        if (src[i] === '\\') i++
        i++
      }
      i++
      blank(start + 1, i - 1)
      continue
    }

    // Template literal — nested ${ } expressions need to stay
    if (ch === '`') {
      i++ // skip opening backtick
      while (i < src.length && src[i] !== '`') {
        if (src[i] === '\\') {
          i += 2
          continue
        }
        if (src[i] === '$' && src[i + 1] === '{') {
          // Skip the ${…} expression by counting braces
          i += 2 // past ${
          let depth = 1
          while (i < src.length && depth > 0) {
            if (src[i] === '{') depth++
            else if (src[i] === '}') depth--
            i++
          }
          continue
        }
        // Plain template content → blank it
        if (chars[i] !== '\n') chars[i] = ' '
        i++
      }
      i++ // skip closing backtick
      continue
    }

    i++
  }

  return chars.join('')
}

export function scanForbidden(userCode: string): ForbiddenResult {
  const violations: string[] = []

  // Raw source checks (these live inside comments so they are NOT stripped)
  if (/@ts-ignore\b/.test(userCode)) {
    violations.push('`@ts-ignore` suppresses all errors — solve it with real types.')
  }
  if (/@ts-nocheck\b/.test(userCode)) {
    violations.push('`@ts-nocheck` disables type checking entirely — not allowed.')
  }
  if (/@ts-expect-error\b/.test(userCode)) {
    violations.push('`@ts-expect-error` is reserved for the test block — remove it from your solution.')
  }

  // Strip literals/comments before pattern matching
  const stripped = stripLiteralsAndComments(userCode)

  if (/:\s*any\b/.test(stripped)) {
    violations.push('Using `any` defeats the exercise — solve it with real types.')
  }
  if (/\bas\s+any\b/.test(stripped)) {
    violations.push('`as any` defeats the exercise — solve it with real types.')
  }
  if (/\bas\s+unknown\s+as\b/.test(stripped)) {
    violations.push('Double assertion (`as unknown as`) is not allowed — solve it without type-casting escape hatches.')
  }
  if (/<any[\s,>]/.test(stripped)) {
    violations.push('Generic `any` argument defeats the exercise — use a real type.')
  }

  return { ok: violations.length === 0, violations }
}
