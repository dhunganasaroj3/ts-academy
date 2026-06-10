/**
 * Embedded TypeScript playground: Monaco editor with live type errors, a Run
 * button (esbuild-wasm → sandboxed iframe) and a console below.
 *
 * Each instance owns one throwaway Monaco model with a unique URI; the model is
 * disposed on unmount so long browsing sessions don't bloat the TS worker.
 * Heavy mounting is deferred until the block scrolls into view — a colorized
 * static placeholder is shown first.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Editor, { type OnMount } from '@monaco-editor/react'
import { monaco } from '../../monaco-env'
import { configureTypeScript } from '../../services/monaco/compiler'
import { installOxcDiagnostics } from '../../services/monaco/oxcProvider'
import { useRunner } from '../../hooks/useRunner'
import { useLazyMount } from '../../hooks/useLazyMount'
import { ConsolePanel } from './ConsolePanel'
import { StaticCode } from './StaticCode'
import './playground.css'

let instanceCounter = 0

interface EmbeddedPlaygroundProps {
  code: string
  /** Online-only snippets (npm imports via esm.sh) show a small badge. */
  usesNpm?: boolean
  /** Mount the editor immediately instead of waiting for viewport entry. */
  eager?: boolean
  minHeight?: number
}

export function EmbeddedPlayground({
  code,
  usesNpm,
  eager = false,
  minHeight = 0,
}: EmbeddedPlaygroundProps) {
  const seed = useMemo(() => code.replace(/\n$/, ''), [code])
  const uri = useMemo(
    () => monaco.Uri.parse(`file:///playground/snippet-${++instanceCounter}.tsx`),
    [],
  )
  const navigate = useNavigate()
  const runner = useRunner()
  const [containerRef, inView] = useLazyMount<HTMLDivElement>()
  const [activated, setActivated] = useState(eager)
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null)
  const modelRef = useRef<import('monaco-editor').editor.ITextModel | null>(null)
  const hostRef = useRef<HTMLDivElement | null>(null)

  const mounted = eager || activated || inView

  const lineCount = seed.split('\n').length
  const editorHeight = Math.max(minHeight, Math.min(520, lineCount * 21 + 24))

  const handleMount: OnMount = useCallback(
    (editor) => {
      editorRef.current = editor
      modelRef.current = editor.getModel()
      runner.setHost(hostRef.current)
    },
    [runner],
  )

  useEffect(() => {
    configureTypeScript()
    installOxcDiagnostics()
  }, [])

  // Dispose the throwaway model on unmount.
  useEffect(() => {
    return () => {
      modelRef.current?.dispose()
      modelRef.current = null
    }
  }, [])

  const currentSource = () => editorRef.current?.getValue() ?? seed

  const handleRun = () => void runner.run(currentSource())

  const handleReset = () => {
    editorRef.current?.setValue(seed)
    runner.clear()
  }

  const handleOpenInPlayground = () => {
    sessionStorage.setItem('ts-academy:playground-code', currentSource())
    navigate('/playground')
  }

  return (
    <div className="playground" ref={containerRef} data-testid="playground">
      <div className="playground__toolbar">
        <span className="playground__lang">
          TS{usesNpm && <span className="playground__badge" title="Imports npm packages via esm.sh — needs internet">npm · online</span>}
        </span>
        <div className="playground__actions">
          <button className="btn btn--ghost" onClick={handleReset}>Reset</button>
          <button className="btn btn--ghost" onClick={handleOpenInPlayground}>
            Open in Playground
          </button>
          <button
            className="btn btn--primary"
            onClick={handleRun}
            disabled={runner.running}
            data-testid="run-button"
          >
            {runner.running ? 'Running…' : '▶ Run'}
          </button>
        </div>
      </div>
      {mounted ? (
        <div style={{ height: editorHeight }}>
          <Editor
            path={uri.toString()}
            defaultLanguage="typescript"
            defaultValue={seed}
            theme="vs-dark"
            onMount={handleMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              padding: { top: 10, bottom: 10 },
              lineNumbersMinChars: 3,
              renderLineHighlight: 'none',
              scrollbar: { alwaysConsumeMouseWheel: false },
              overviewRulerLanes: 0,
              fixedOverflowWidgets: true,
            }}
          />
        </div>
      ) : (
        <div onClick={() => setActivated(true)} style={{ cursor: 'text' }}>
          <StaticCode code={seed} />
        </div>
      )}
      {(runner.hasRun || runner.running) && <ConsolePanel runner={runner} />}
      {/* Hidden sandbox host — console output is the visible surface. */}
      <div ref={hostRef} className="playground__sandbox-host" aria-hidden="true" />
    </div>
  )
}
