import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import type { Quiz, Question } from '../types/quiz'
import { getExam } from '../content/loader'
import { TIERS } from '../content/manifest'
import { useProgress, progressActions } from '../services/progress/store'
import { QuizRunner } from '../components/quiz/QuizRunner'
import '../components/quiz/quiz.css'

type ExamPhase = 'start' | 'running' | 'result'

interface ResultState {
  score: number
  total: number
  passed: boolean
}

function sampleQuestions(questions: Question[], count: number): Question[] {
  const shuffled = [...questions]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function ExamPage() {
  const { tierId } = useParams<{ tierId: string }>()
  const exam = useMemo(() => (tierId ? getExam(tierId) : undefined), [tierId])
  const tierInfo = TIERS.find((t) => t.id === tierId)
  const progress = useProgress()
  const examProgress = tierId ? progress.exams[tierId] : undefined

  const [phase, setPhase] = useState<ExamPhase>('start')
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null)
  const [result, setResult] = useState<ResultState | null>(null)

  if (!exam) {
    return (
      <div className="exam-page">
        <div className="exam-not-ready">
          <p style={{ fontSize: '32px', margin: '0' }}>📝</p>
          <p>
            No exam written yet for this tier.
            {tierInfo ? ` (${tierInfo.title})` : ''}
            {' '}Check back after the content is published.
          </p>
        </div>
      </div>
    )
  }

  function handleStart() {
    if (!exam) return
    const sampled = sampleQuestions(exam.questions, exam.ask)
    const syntheticQuiz: Quiz = {
      lessonId: exam.tierId,
      questions: sampled,
    }
    setActiveQuiz(syntheticQuiz)
    setPhase('running')
    setResult(null)
  }

  function handleComplete(score: number, total: number) {
    if (!exam || !tierId) return
    const passed = (score / total) * 100 >= exam.passPct
    progressActions.recordExam(tierId, score, total, exam.passPct)
    setResult({ score, total, passed })
    setPhase('result')
  }

  function handleRetake() {
    setPhase('start')
    setActiveQuiz(null)
    setResult(null)
  }

  const titleLabel = tierInfo ? `${tierInfo.title} Exam` : exam.title

  if (phase === 'running' && activeQuiz) {
    return (
      <div className="exam-page">
        <div className="exam-page__header">
          <h1>{titleLabel}</h1>
          <p className="exam-page__meta">
            {activeQuiz.questions.length} questions — pass at {exam.passPct}%
          </p>
        </div>
        <QuizRunner quiz={activeQuiz} onComplete={handleComplete} />
      </div>
    )
  }

  if (phase === 'result' && result) {
    const pct = Math.round((result.score / result.total) * 100)
    return (
      <div className="exam-page">
        <div className="exam-page__header">
          <h1>{titleLabel}</h1>
        </div>
        <div className="exam-result">
          <div className="exam-result__badge">{result.passed ? '🏅' : '📖'}</div>
          <h2
            className={`exam-result__title ${
              result.passed ? 'exam-result__title--pass' : 'exam-result__title--fail'
            }`}
          >
            {result.passed ? 'Passed!' : 'Not quite — keep studying'}
          </h2>
          <p className="exam-result__score">
            {result.score} / {result.total} correct ({pct}%) — need {exam.passPct}% to pass
          </p>
          <div className="exam-result__actions">
            <button className="btn btn--primary" onClick={handleRetake}>
              Retake Exam
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Start screen
  const prevBest = examProgress
    ? Math.round((examProgress.bestScore / examProgress.total) * 100)
    : null

  return (
    <div className="exam-page">
      <div className="exam-page__header">
        <h1>{titleLabel}</h1>
        <p className="exam-page__meta">{exam.title}</p>
      </div>

      <div className="exam-start-card">
        <div className="exam-start-card__row">
          <div className="exam-start-card__stat">
            <span className="exam-start-card__stat-label">Questions</span>
            <span className="exam-start-card__stat-value">{exam.ask}</span>
          </div>
          <div className="exam-start-card__stat">
            <span className="exam-start-card__stat-label">Pool size</span>
            <span className="exam-start-card__stat-value">{exam.questions.length}</span>
          </div>
          <div className="exam-start-card__stat">
            <span className="exam-start-card__stat-label">Pass at</span>
            <span className="exam-start-card__stat-value">{exam.passPct}%</span>
          </div>
        </div>

        {prevBest !== null && (
          <p
            className={`exam-best ${examProgress?.passed ? 'exam-best--passed' : ''}`}
          >
            Previous best:{' '}
            <strong>
              {examProgress!.bestScore} / {examProgress!.total} ({prevBest}%)
              {examProgress?.passed ? ' — Passed' : ''}
            </strong>
          </p>
        )}

        <button className="btn btn--primary" onClick={handleStart}>
          Start Exam
        </button>
      </div>
    </div>
  )
}
