import { Link, useParams } from 'react-router-dom'
import { adjacentLessons, getLesson, TIERS } from '../../content/manifest'
import { getLessonExercises, getLessonMarkdown, getLessonQuiz } from '../../content/loader'
import { useProgress, progressActions } from '../../services/progress/store'
import { MarkdownDoc } from './MarkdownDoc'
import { QuizRunner } from '../quiz/QuizRunner'
import { ExerciseCard } from '../exercise/ExerciseCard'
import './lesson.css'

export function LessonPage() {
  const { tierId = '', slug = '' } = useParams()
  const meta = getLesson(tierId, slug)
  const progress = useProgress()

  if (!meta) {
    return (
      <div className="lesson-page">
        <h1>Lesson not found</h1>
        <Link to="/">Back to syllabus</Link>
      </div>
    )
  }

  const markdown = getLessonMarkdown(meta.id)
  const quiz = getLessonQuiz(meta.id)
  const exercises = getLessonExercises(meta.id)
  const tier = TIERS.find((t) => t.id === meta.tierId)
  const { prev, next } = adjacentLessons(meta.id)
  const read = Boolean(progress.lessons[meta.id])

  return (
    <div className="lesson-page" key={meta.id}>
      <div className="lesson-page__head">
        <span className={`tier-chip tier-chip--${meta.tierId}`}>
          Tier {tier?.num} · {tier?.title}
        </span>
        <span className="lesson-page__minutes">~{meta.minutes} min</span>
      </div>

      {markdown ? (
        <MarkdownDoc markdown={markdown} />
      ) : (
        <div className="lesson-page__pending">
          <h1>{meta.title}</h1>
          <p>This lesson's content hasn't been written yet.</p>
        </div>
      )}

      {quiz && quiz.questions.length > 0 && (
        <section className="lesson-page__section" id="quiz">
          <h2>✅ Check your understanding</h2>
          <QuizRunner
            quiz={quiz}
            onComplete={(score, total) => progressActions.recordQuiz(meta.id, score, total)}
          />
        </section>
      )}

      {exercises.length > 0 && (
        <section className="lesson-page__section" id="exercises">
          <h2>🧩 Exercises</h2>
          {exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} />
          ))}
        </section>
      )}

      <div className="lesson-page__footer">
        <button
          className={read ? 'btn' : 'btn btn--primary'}
          onClick={() => progressActions.markLessonRead(meta.id)}
          data-testid="mark-complete"
        >
          {read ? '✓ Completed' : 'Mark lesson complete'}
        </button>
        <div className="lesson-page__nav">
          {prev && (
            <Link className="btn" to={`/lesson/${prev.tierId}/${prev.slug}`}>
              ← {prev.title}
            </Link>
          )}
          {next && (
            <Link className="btn" to={`/lesson/${next.tierId}/${next.slug}`}>
              {next.title} →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
