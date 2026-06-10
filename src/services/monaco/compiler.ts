/**
 * TypeScript language-service configuration for the lesson playgrounds.
 *
 * These options apply to the *virtual* code the learner edits — they are
 * independent of the app's own tsconfig.json.
 *
 * `moduleDetection: Force` (numeric 3) is load-bearing: it makes EVERY snippet
 * model its own module, so the many independent playgrounds embedded across a
 * lesson page never collide with "Cannot redeclare block-scoped variable"
 * errors under eager model sync.
 */
import { typescript } from 'monaco-editor'
import { EXERCISE_HELPERS_DTS } from '../exercise/helpersDts'

let configured = false

export function configureTypeScript() {
  if (configured) return
  configured = true

  const { typescriptDefaults } = typescript

  const compilerOptions: import('monaco-editor').typescript.CompilerOptions = {
    target: typescript.ScriptTarget.ESNext,
    module: typescript.ModuleKind.ESNext,
    moduleResolution: typescript.ModuleResolutionKind.NodeJs,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    allowSyntheticDefaultImports: true,
    jsx: typescript.JsxEmit.ReactJSX,
    allowNonTsExtensions: true,
    skipLibCheck: true,
    // ModuleDetectionKind.Force — not exposed on monaco's enum surface.
    moduleDetection: 3 as unknown as import('monaco-editor').typescript.CompilerOptions[string],
  }

  typescriptDefaults.setCompilerOptions(compilerOptions)

  // Ship every open model to the TS worker so the hidden exercise-check models
  // and visible editors share one project view.
  typescriptDefaults.setEagerModelSync(true)

  typescriptDefaults.setDiagnosticsOptions({
    noSemanticValidation: false,
    noSyntaxValidation: false,
    noSuggestionDiagnostics: false,
  })

  // Type-challenges helpers (Expect, Equal, …) available ambiently in every
  // playground and exercise without imports.
  typescriptDefaults.addExtraLib(
    EXERCISE_HELPERS_DTS,
    'file:///lib/ts-academy-helpers.d.ts',
  )
}
