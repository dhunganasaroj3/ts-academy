import { useState, useCallback } from 'react'
import type { Quiz, Question } from '../../types/quiz'
import { QuestionCard } from './QuestionCard'
import './quiz.css'

export interface QuizRunnerProps {
  quiz: Quiz
  onComplete: (score: number, total: number) => void
}

interface AnswerRecord {
  question: Question
  selected: number | boolean
  correct: boolean
}

type Phase = 'quiz' | 'summary'

function isCorrect(question: Question, selected: number | boolean): boolean {
  if (question.kind === 'tf') return selected === question.answer
  return selected === question.answer
}


export function QuizRunner({ quiz, onComplete }: QuizRunnerProps) {
  const [questions, setQuestions] = useState<Question[]>(quiz.questions)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<(AnswerRecord | null)[]>(() =>
    new Array(quiz.questions.length).fill(null),
  )
  const [phase, setPhase] = useState<Phase>('quiz')
  const [completeCalled, setCompleteCalled] = useState(false)

  // Merged score tracking for retries
  const [mergedCorrect, setMergedCorrect] = useState(0)
  const [mergedTotal, setMergedTotal] = useState(quiz.questions.length)

  const currentQuestion = questions[currentIdx]
  const currentAnswer = answers[currentIdx] ?? null

  const handleAnswer = useCallback(
    (selected: number | boolean) => {
      if (answers[currentIdx] !== null) return
      const correct = isCorrect(currentQuestion, selected)
      const record: AnswerRecord = { question: currentQuestion, selected, correct }
      setAnswers((prev) => {
        const next = [...prev]
        next[currentIdx] = record
        return next
      })
    },
    [currentIdx, currentQuestion, answers],
  )

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1)
    } else {
      // Quiz complete — compute score and transition to summary
      const finalAnswers = [...answers]
      if (finalAnswers[currentIdx] === null) return // shouldn't happen

      const totalCorrect = finalAnswers.filter((a) => a?.correct).length

      if (!completeCalled) {
        setCompleteCalled(true)
        setMergedCorrect(totalCorrect)
        setMergedTotal(questions.length)
        onComplete(totalCorrect, questions.length)
      }
      setPhase('summary')
    }
  }, [currentIdx, questions.length, answers, completeCalled, onComplete])

  const handleRetryMissed = useCallback(() => {
    const missed = answers.filter((a) => a !== null && !a.correct).map((a) => a!.question)
    if (missed.length === 0) return

    // Count correct from previous run to carry forward
    const prevCorrect = answers.filter((a) => a?.correct).length

    setMergedCorrect(prevCorrect)
    setMergedTotal(quiz.questions.length)
    setQuestions(missed)
    setCurrentIdx(0)
    setAnswers(new Array(missed.length).fill(null))
    setPhase('quiz')
  }, [answers, quiz.questions.length])

  const handleRestart = useCallback(() => {
    setQuestions(quiz.questions)
    setCurrentIdx(0)
    setAnswers(new Array(quiz.questions.length).fill(null))
    setPhase('quiz')
    setCompleteCalled(false)
    setMergedCorrect(0)
    setMergedTotal(quiz.questions.length)
  }, [quiz.questions])

  if (phase === 'summary') {
    const totalCorrect = mergedCorrect
    const total = mergedTotal
    const missed = answers.filter((a) => a !== null && !a.correct)

    return (
      <div className="quiz">
        <div className="quiz-summary">
          <p className="quiz-summary__heading">Quiz Complete</p>
          <p className="quiz-summary__score">
            Score: <strong>{totalCorrect} / {total}</strong>
            {' '}({Math.round((totalCorrect / total) * 100)}%)
          </p>
          <ul className="quiz-summary__list">
            {quiz.questions.map((q, i) => {
              // Find the answer for this question by matching id
              const ans = answers.find((a) => a?.question.id === q.id) ??
                answers[i] ?? null
              const correct = ans?.correct ?? false
              return (
                <li key={q.id} className="quiz-summary__item">
                  <em className="quiz-summary__icon">{correct ? '✓' : '✗'}</em>
                  <span>{q.prompt.split('\n')[0]}</span>
                </li>
              )
            })}
          </ul>
          <div className="quiz-summary__actions">
            {missed.length > 0 && (
              <button className="btn btn--primary" onClick={handleRetryMissed}>
                Retry missed only ({missed.length})
              </button>
            )}
            <button className="btn" onClick={handleRestart}>
              Restart
            </button>
          </div>
        </div>
      </div>
    )
  }

  const dotStates = questions.map((_q, i) => {
    if (i === currentIdx) return 'current'
    const ans = answers[i]
    if (ans === null) return 'unanswered'
    return ans.correct ? 'correct' : 'wrong'
  })

  return (
    <div className="quiz">
      <div className="quiz__progress">
        <span className="quiz__progress-label">
          {currentIdx + 1} / {questions.length}
        </span>
        <div className="quiz__dots">
          {dotStates.map((state, i) => (
            <span
              key={i}
              className={[
                'quiz__dot',
                state === 'current' ? 'quiz__dot--current' : '',
                state === 'correct' ? 'quiz__dot--correct' : '',
                state === 'wrong' ? 'quiz__dot--wrong' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </div>
      </div>

      <QuestionCard
        question={currentQuestion}
        answer={currentAnswer}
        onAnswer={handleAnswer}
      />

      {currentAnswer !== null && (
        <div className="quiz__nav">
          <button className="btn btn--primary" onClick={handleNext}>
            {currentIdx < questions.length - 1 ? 'Next' : 'See results'}
          </button>
        </div>
      )}
    </div>
  )
}
