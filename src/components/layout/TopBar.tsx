import { LESSONS } from '../../content/manifest'
import { useProgress } from '../../services/progress/store'
import './layout.css'

export function TopBar() {
  const progress = useProgress()
  const read = LESSONS.filter((l) => progress.lessons[l.id]).length
  const pct = Math.round((read / LESSONS.length) * 100)

  return (
    <header className="topbar">
      <span className="topbar__title">TypeScript: 0 → Hero</span>
      <div className="topbar__progress" title={`${read}/${LESSONS.length} lessons completed`}>
        <div className="topbar__bar">
          <div className="topbar__fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="topbar__pct" data-testid="overall-progress">{pct}%</span>
      </div>
    </header>
  )
}
