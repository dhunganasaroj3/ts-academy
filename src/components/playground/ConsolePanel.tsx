/** Console output list for a playground run. */
import { useEffect, useRef } from 'react'
import type { RunnerApi } from '../../hooks/useRunner'
import './playground.css'

interface ConsolePanelProps {
  runner: RunnerApi
}

export function ConsolePanel({ runner }: ConsolePanelProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'nearest' })
  }, [runner.logs])

  return (
    <div className="console-panel" data-testid="console-panel">
      <div className="console-panel__logs">
        {runner.logs.length === 0 && (
          <div className="console-panel__empty">
            {runner.running ? 'Running…' : 'Output will appear here when you Run.'}
          </div>
        )}
        {runner.logs.map((entry) => (
          <div key={entry.id} className={`console-line console-line--${entry.level}`}>
            {entry.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
