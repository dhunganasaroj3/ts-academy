/**
 * Drives the build → sandbox pipeline for one playground instance and
 * collects its console output.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { bundle } from '../services/run/bundle'
import {
  runInSandbox,
  type ConsoleLevel,
  type SandboxMessage,
} from '../services/run/sandbox'

export interface LogEntry {
  id: number
  level: ConsoleLevel | 'system'
  text: string
}

export interface RunnerApi {
  logs: LogEntry[]
  running: boolean
  hasRun: boolean
  run: (source: string) => Promise<void>
  clear: () => void
  /** Attach the (hidden) iframe host element. */
  setHost: (el: HTMLElement | null) => void
}

let runCounter = 0
let logCounter = 0

export function useRunner(): RunnerApi {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [running, setRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)
  const hostRef = useRef<HTMLElement | null>(null)
  const currentRunId = useRef<string>('')

  const append = useCallback((level: LogEntry['level'], text: string) => {
    setLogs((prev) => [...prev, { id: ++logCounter, level, text }])
  }, [])

  // Listen for sandbox messages from this runner's active run only.
  useEffect(() => {
    function onMessage(e: MessageEvent<SandboxMessage>) {
      const data = e.data
      if (!data || data.channel !== 'ts-academy-sandbox') return
      if (data.runId !== currentRunId.current) return
      if (data.kind === 'done') {
        setRunning(false)
        return
      }
      if (data.kind === 'console' && data.level) {
        append(data.level, data.text ?? '')
      } else if (data.kind === 'error') {
        append('error', data.text ?? 'Unknown error')
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [append])

  const clear = useCallback(() => setLogs([]), [])

  const run = useCallback(
    async (source: string) => {
      clear()
      setRunning(true)
      setHasRun(true)
      const runId = `run-${++runCounter}`
      currentRunId.current = runId

      const result = await bundle(source)
      if (currentRunId.current !== runId) return // superseded by a newer run

      if (result.code == null) {
        for (const err of result.errors) append('error', err)
        append('system', 'Build failed.')
        setRunning(false)
        return
      }
      for (const w of result.warnings) append('warn', w)

      const host = hostRef.current
      if (!host) {
        append('error', 'No sandbox host attached.')
        setRunning(false)
        return
      }
      runInSandbox(host, result.code, runId)
    },
    [append, clear],
  )

  const setHost = useCallback((el: HTMLElement | null) => {
    hostRef.current = el
  }, [])

  return { logs, running, hasRun, run, clear, setHost }
}
