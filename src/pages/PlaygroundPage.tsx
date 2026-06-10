/** Full-page TypeScript playground. */
import { useMemo } from 'react'
import { EmbeddedPlayground } from '../components/playground/EmbeddedPlayground'

const DEFAULT_CODE = `// TypeScript Playground — type errors show live, ▶ Run executes the code.
// npm imports work too (via esm.sh):  import { z } from 'zod'

interface User {
  id: number
  name: string
  role: 'admin' | 'member'
}

const users: User[] = [
  { id: 1, name: 'Gatsby', role: 'admin' },
  { id: 2, name: 'Daisy', role: 'member' },
]

function byRole(role: User['role']): User[] {
  return users.filter((u) => u.role === role)
}

console.log(byRole('admin'))
`

export function PlaygroundPage() {
  // Code handed off from an embedded playground's "Open in Playground".
  const code = useMemo(() => {
    const handoff = sessionStorage.getItem('ts-academy:playground-code')
    if (handoff) {
      sessionStorage.removeItem('ts-academy:playground-code')
      return handoff
    }
    return DEFAULT_CODE
  }, [])

  return (
    <div style={{ padding: '24px 40px 60px', maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>Playground</h1>
      <p style={{ color: 'var(--text-dim)' }}>
        Scratchpad with full type checking and execution. Nothing here is saved.
      </p>
      <EmbeddedPlayground code={code} eager minHeight={420} />
    </div>
  )
}
