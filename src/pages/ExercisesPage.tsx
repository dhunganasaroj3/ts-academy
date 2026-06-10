/**
 * /exercises — Browse all exercises grouped by tier and lesson, with filters.
 */
import { useState, useMemo } from 'react'
import type { Difficulty } from '../types/exercise'
import { getAllExercises } from '../content/loader'
import { TIERS, LESSONS } from '../content/manifest'
import { useProgress } from '../services/progress/store'
import { ExerciseCard } from '../components/exercise/ExerciseCard'
import '../components/exercise/exercise.css'

type DifficultyFilter = 'all' | Difficulty
type StatusFilter = 'all' | 'solved' | 'unsolved'

const DIFFICULTY_OPTS: { value: DifficultyFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'warmup', label: 'Warmup' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
]

const STATUS_OPTS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'solved', label: 'Solved' },
  { value: 'unsolved', label: 'Unsolved' },
]

export function ExercisesPage() {
  const progress = useProgress()
  const allExercises = useMemo(() => getAllExercises(), [])

  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const solvedCount = allExercises.filter(
    (e) => progress.exercises[e.id]?.solved,
  ).length

  const filtered = useMemo(() => {
    return allExercises.filter((ex) => {
      if (diffFilter !== 'all' && ex.difficulty !== diffFilter) return false
      if (statusFilter === 'solved' && !progress.exercises[ex.id]?.solved) return false
      if (statusFilter === 'unsolved' && progress.exercises[ex.id]?.solved) return false
      return true
    })
  }, [allExercises, diffFilter, statusFilter, progress])

  // Group filtered exercises by tier then by lesson
  const grouped = useMemo(() => {
    return TIERS.map((tier) => {
      const tierExercises = filtered.filter((ex) =>
        ex.lessonId.startsWith(tier.id + '/'),
      )

      const byLesson = LESSONS.filter((l) => l.tierId === tier.id)
        .map((lesson) => ({
          lesson,
          exercises: tierExercises.filter((ex) => ex.lessonId === lesson.id),
        }))
        .filter((g) => g.exercises.length > 0)

      return { tier, byLesson, total: tierExercises.length }
    }).filter((g) => g.total > 0)
  }, [filtered])

  return (
    <div className="exercises-page">
      <div className="exercises-page__header">
        <h1 className="exercises-page__title">Exercises</h1>
        <p className="exercises-page__subtitle">
          Type-challenges-style exercises — your code is validated by the TypeScript
          compiler in the browser.
        </p>
        <p className="exercises-page__stats">
          <strong>{solvedCount}</strong> / {allExercises.length} solved
        </p>
      </div>

      {/* Filters */}
      <div className="exercises-page__filters">
        <div className="exercises-page__filter-group">
          <span className="exercises-page__filter-label">Difficulty</span>
          {DIFFICULTY_OPTS.map(({ value, label }) => (
            <button
              key={value}
              className={`filter-chip${diffFilter === value ? ' filter-chip--active' : ''}`}
              onClick={() => setDiffFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="exercises-page__filter-group">
          <span className="exercises-page__filter-label">Status</span>
          {STATUS_OPTS.map(({ value, label }) => (
            <button
              key={value}
              className={`filter-chip${statusFilter === value ? ' filter-chip--active' : ''}`}
              onClick={() => setStatusFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tier groups */}
      {grouped.length === 0 ? (
        <p className="exercises-page__empty">No exercises match the current filters.</p>
      ) : (
        grouped.map(({ tier, byLesson }) => (
          <section key={tier.id} className="exercises-tier">
            <div className="exercises-tier__heading">
              <h2
                className="exercises-tier__title"
                style={{ color: `var(--${tier.id})` }}
              >
                {tier.title}
              </h2>
              <span className="exercises-tier__subtitle">{tier.subtitle}</span>
            </div>

            {byLesson.map(({ lesson, exercises }) => (
              <div key={lesson.id} className="exercises-lesson-group">
                <p className="exercises-lesson-group__title">
                  <a href={`#/lesson/${lesson.id}`}>{lesson.title}</a>
                </p>
                {exercises.map((ex) => (
                  <ExerciseCard key={ex.id} exercise={ex} />
                ))}
              </div>
            ))}
          </section>
        ))
      )}
    </div>
  )
}
