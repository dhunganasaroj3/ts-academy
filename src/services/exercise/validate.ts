/**
 * Exercise validation engine.
 *
 * Combines the user's code with the exercise's immutable test block, runs the
 * result through Monaco's TypeScript language service, maps any diagnostics
 * back to human-readable problems, and applies the forbidden-pattern scan.
 *
 * The hidden check model lives at file:///__check__/<safe-id>.ts and is NEVER
 * attached to a visible editor — it exists purely so the TS worker validates it.
 */

import { typescript } from 'monaco-editor'
import type { Exercise } from '../../types/exercise'
import { monaco } from '../../monaco-env'
import { configureTypeScript } from '../monaco/compiler'
import { scanForbidden } from './forbidden'

export interface ValidationProblem {
  message: string
  line?: number
  inTests: boolean
}

export interface ValidationResult {
  pass: boolean
  problems: ValidationProblem[]
}

const TEST_SEPARATOR = '\n// === tests (read-only) ===\n'

/** Flatten a diagnostic message that may be a DiagnosticMessageChain. */
function flattenMessage(
  msg: string | { messageText: string; next?: { messageText: string; next?: unknown }[] },
): string {
  if (typeof msg === 'string') return msg
  const parts: string[] = [msg.messageText]
  let chain = msg.next
  while (chain && chain.length > 0) {
    parts.push(chain[0].messageText)
    chain = (chain[0] as { next?: typeof chain }).next
  }
  return parts.join(' → ')
}

/** Convert a safe id to a model URI string. */
function checkUri(exerciseId: string): string {
  const safeId = exerciseId.replace(/\//g, '__')
  return `file:///__check__/${safeId}.ts`
}

/**
 * Validate user code against the exercise's test suite.
 *
 * @param exercise  The exercise definition (id + testCode are essential).
 * @param userCode  The learner's current editor content.
 */
export async function validateExercise(
  exercise: Exercise,
  userCode: string,
): Promise<ValidationResult> {
  configureTypeScript()

  const combinedSource = userCode + TEST_SEPARATOR + exercise.testCode
  const testSectionOffset = userCode.length + TEST_SEPARATOR.length

  const uriString = checkUri(exercise.id)
  const uri = monaco.Uri.parse(uriString)

  // Reuse the existing model if present; create otherwise.
  let model = monaco.editor.getModel(uri)
  if (!model) {
    model = monaco.editor.createModel(combinedSource, 'typescript', uri)
  } else {
    // Update in place — eager model sync will ship it to the worker.
    model.setValue(combinedSource)
  }

  // Give the worker the updated content before querying.
  const getWorker = await typescript.getTypeScriptWorker()
  const client = await getWorker(model.uri)

  // Query diagnostics — retry once after 300 ms if results look stale
  // (race between setValue and worker pick-up in some browsers).
  async function fetchDiagnostics() {
    const [sem, syn] = await Promise.all([
      client.getSemanticDiagnostics(uriString),
      client.getSyntacticDiagnostics(uriString),
    ])
    return [...sem, ...syn]
  }

  let diags = await fetchDiagnostics()
  if (diags.length === 0) {
    // Give the worker a moment then retry to avoid stale-empty results.
    await new Promise<void>((r) => setTimeout(r, 300))
    diags = await fetchDiagnostics()
  }

  // Forbidden pattern scan on user code only.
  const { violations } = scanForbidden(userCode)

  const problems: ValidationProblem[] = []

  // Map TS diagnostics to problems.
  for (const diag of diags) {
    const rawMessage = flattenMessage(diag.messageText)
    const start = diag.start ?? 0
    const inTests = start >= testSectionOffset

    let message: string
    let line: number | undefined

    if (inTests) {
      // Compute line relative to test block.
      const testOffset = start - testSectionOffset
      const testLines = exercise.testCode.slice(0, testOffset).split('\n')
      const testLine = testLines.length
      message = `Test assertion failed: ${rawMessage}`
      line = testLine
    } else {
      // Line in user code.
      const userLines = userCode.slice(0, start).split('\n')
      line = userLines.length
      message = rawMessage
    }

    problems.push({ message, line, inTests })
  }

  // Add forbidden violations as problems.
  for (const v of violations) {
    problems.push({ message: v, inTests: false })
  }

  const pass = problems.length === 0

  return { pass, problems }
}
