import { NavLink } from 'react-router-dom'
import { LESSONS, TIERS, lessonsForTier } from '../../content/manifest'
import { useProgress } from '../../services/progress/store'
import './layout.css'

export function Sidebar() {
  const progress = useProgress()

  return (
    <nav className="sidebar" data-testid="sidebar">
      <div className="sidebar__top">
        <NavLink to="/" className="sidebar__brand">
          <span className="sidebar__logo">TS</span> Academy
        </NavLink>
      </div>
      <div className="sidebar__links">
        <NavLink to="/playground" className="sidebar__pagelink">⌨ Playground</NavLink>
        <NavLink to="/exercises" className="sidebar__pagelink">🧩 Exercises</NavLink>
      </div>
      <div className="sidebar__tree">
        {TIERS.map((tier) => {
          const lessons = lessonsForTier(tier.id)
          const done = lessons.filter((l) => progress.lessons[l.id]).length
          return (
            <details key={tier.id} open={tier.id === firstIncompleteTier(progress.lessons)}>
              <summary className={`sidebar__tier sidebar__tier--${tier.id}`}>
                <span>Tier {tier.num} — {tier.title}</span>
                <span className="sidebar__count">{done}/{lessons.length}</span>
              </summary>
              <ul>
                {lessons.map((l) => (
                  <li key={l.id}>
                    <NavLink
                      to={`/lesson/${l.tierId}/${l.slug}`}
                      className={({ isActive }) =>
                        `sidebar__lesson${isActive ? ' sidebar__lesson--active' : ''}`
                      }
                    >
                      <span className="sidebar__check">
                        {progress.lessons[l.id] ? '✓' : ''}
                      </span>
                      {l.title}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink
                    to={`/exam/${tier.id}`}
                    className={({ isActive }) =>
                      `sidebar__lesson sidebar__lesson--exam${isActive ? ' sidebar__lesson--active' : ''}`
                    }
                  >
                    <span className="sidebar__check">
                      {progress.exams[tier.id]?.passed ? '🏅' : ''}
                    </span>
                    Tier {tier.num} Exam
                  </NavLink>
                </li>
              </ul>
            </details>
          )
        })}
      </div>
    </nav>
  )
}

function firstIncompleteTier(read: Record<string, unknown>): string {
  for (const tier of TIERS) {
    if (LESSONS.some((l) => l.tierId === tier.id && !read[l.id])) return tier.id
  }
  return TIERS[0].id
}
