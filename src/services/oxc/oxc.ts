/**
 * OXC parser integration (browser WASM) — parse-only, used for instant
 * syntax-error diagnostics ahead of the TS worker round-trip.
 *
 * The `@oxc-parser/wasm` package is frozen/deprecated at 0.60.0, so everything
 * is lazy-loaded and wrapped in try/catch with API feature-detection — if it
 * fails to load, fast diagnostics silently disable and the app is unaffected.
 */
import wasmURL from '@oxc-parser/wasm/web/oxc_parser_wasm_bg.wasm?url'

type OxcModule = {
  default: (input: unknown) => Promise<unknown>
  parseSync: (source: string, options?: unknown) => { program?: unknown; errors?: unknown[] }
}

let modPromise: Promise<OxcModule | null> | null = null

async function getOxc(): Promise<OxcModule | null> {
  if (!modPromise) {
    modPromise = (async () => {
      try {
        const mod = (await import('@oxc-parser/wasm/web/oxc_parser_wasm.js')) as unknown as OxcModule
        if (typeof mod.default === 'function') {
          // Newer wasm-bindgen prefers a single options object.
          await mod.default({ module_or_path: wasmURL })
        }
        if (typeof mod.parseSync !== 'function') return null
        return mod
      } catch (err) {
        console.warn('[oxc] failed to load; fast diagnostics disabled', err)
        return null
      }
    })()
  }
  return modPromise
}

export interface ParseError {
  message: string
  start: number // byte offset
  end: number
}

/** Return syntax/parse errors with byte offsets. */
export async function getParseErrors(source: string, filename = 'file.ts'): Promise<ParseError[]> {
  const oxc = await getOxc()
  if (!oxc) return []
  try {
    const result = oxc.parseSync(source, { sourceFilename: filename })
    const errors = (result.errors as Array<Record<string, unknown>>) ?? []
    return errors.map((e) => ({
      message: String(e.message ?? 'Syntax error'),
      start: Number((e.labels as Array<{ start?: number }>)?.[0]?.start ?? 0),
      end: Number((e.labels as Array<{ end?: number }>)?.[0]?.end ?? 0),
    }))
  } catch {
    return []
  }
}
