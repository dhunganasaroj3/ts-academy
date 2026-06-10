import { Link } from 'react-router-dom'
import { LESSONS, TIERS, lessonsForTier } from '../../content/manifest'
import { useProgress, progressActions } from '../../services/progress/store'
import { getProgress } from '../../services/progress/store'
import './home.css'

export function Home() {
  const progress = useProgress()
  const readCount = LESSONS.filter((l) => progress.lessons[l.id]).length
  const pct = Math.round((readCount / LESSONS.length) * 100)
  const nextLesson = LESSONS.find((l) => !progress.lessons[l.id])

  return (
    <div className="home">
      <div className="home__hero">
        <div>
          <h1>TypeScript: 0 → Hero</h1>
          <p className="home__tagline">
            {LESSONS.length} lessons · 5 tiers · quizzes, exercises and a live playground.
            Built for JavaScript developers — every concept comes with where you'll
            actually use it in real apps.
          </p>
          {nextLesson ? (
            <Link
              className="btn btn--primary home__continue"
              to={`/lesson/${nextLesson.tierId}/${nextLesson.slug}`}
              data-testid="continue-button"
            >
              {readCount === 0 ? '🚀 Start learning' : `▶ Continue: ${nextLesson.title}`}
            </Link>
          ) : (
            <p className="home__done">🎉 All lessons complete — you're a TS Hero!</p>
          )}
        </div>
        <ProgressRing pct={pct} />
      </div>

      {TIERS.map((tier) => {
        const lessons = lessonsForTier(tier.id)
        const done = lessons.filter((l) => progress.lessons[l.id]).length
        const tierPct = Math.round((done / lessons.length) * 100)
        return (
          <section key={tier.id} className="home__tier">
            <div className="home__tier-head">
              <h2>
                <span className={`tier-dot tier-dot--${tier.id}`} />
                Tier {tier.num} — {tier.title}
              </h2>
              <span className="home__tier-sub">{tier.subtitle}</span>
              <div className="home__tier-bar">
                <div className={`home__tier-fill home__tier-fill--${tier.id}`} style={{ width: `${tierPct}%` }} />
              </div>
            </div>
            <div className="home__cards">
              {lessons.map((l) => (
                <Link
                  key={l.id}
                  to={`/lesson/${l.tierId}/${l.slug}`}
                  className={`lesson-card${progress.lessons[l.id] ? ' lesson-card--done' : ''}`}
                >
                  <div className="lesson-card__title">
                    {progress.lessons[l.id] && <span className="lesson-card__check">✓ </span>}
                    {l.title}
                  </div>
                  <div className="lesson-card__tags">
                    {l.realWorldTags.map((t) => (
                      <span key={t} className="lesson-card__tag">{t}</span>
                    ))}
                  </div>
                  <div className="lesson-card__minutes">~{l.minutes} min</div>
                </Link>
              ))}
              <Link to={`/exam/${tier.id}`} className="lesson-card lesson-card--exam">
                <div className="lesson-card__title">
                  {progress.exams[tier.id]?.passed ? '🏅 ' : '📝 '}
                  Tier {tier.num} Exam
                </div>
                <div className="lesson-card__minutes">
                  {progress.exams[tier.id]
                    ? `Best: ${progress.exams[tier.id].bestScore}/${progress.exams[tier.id].total}`
                    : 'Test everything from this tier'}
                </div>
              </Link>
            </div>
          </section>
        )
      })}

      <section className="home__data">
        <button className="btn" onClick={exportProgress}>Export progress</button>
        <button className="btn" onClick={importProgress}>Import progress</button>
        <button
          className="btn"
          onClick={() => {
            if (confirm('Reset ALL progress? This cannot be undone.')) progressActions.resetAll()
          }}
        >
          Reset progress
        </button>
      </section>
    </div>
  )
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <svg className="progress-ring" width="130" height="130" viewBox="0 0 130 130">
      <circle cx="65" cy="65" r={r} fill="none" stroke="var(--border)" strokeWidth="10" />
      <circle
        cx="65"
        cy="65"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct / 100)}
        transform="rotate(-90 65 65)"
      />
      <text x="65" y="71" textAnchor="middle" fill="var(--text)" fontSize="22" fontWeight="700">
        {pct}%
      </text>
    </svg>
  )
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(getProgress(), null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'ts-academy-progress.json'
  a.click()
  URL.revokeObjectURL(a.href)
}

function importProgress() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'application/json'
  input.onchange = async () => {
    const file = input.files?.[0]
    if (!file) return
    try {
      progressActions.importAll(JSON.parse(await file.text()))
    } catch {
      alert('Could not import that file — is it a ts-academy progress export?')
    }
  }
  input.click()
}
