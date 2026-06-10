/**
 * Non-interactive code block, syntax-highlighted with monaco's colorizer so it
 * matches the live editors exactly (no separate highlighter dependency).
 */
import { useEffect, useRef } from 'react'
import { monaco } from '../../monaco-env'
import './playground.css'

interface StaticCodeProps {
  code: string
  language?: string
}

export function StaticCode({ code, language = 'typescript' }: StaticCodeProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.textContent = code
    el.dataset.lang = language
    void monaco.editor.colorizeElement(el, { theme: 'vs-dark', tabSize: 2 })
  }, [code, language])

  return (
    <pre className="static-code">
      <code ref={ref} data-lang={language} />
    </pre>
  )
}
