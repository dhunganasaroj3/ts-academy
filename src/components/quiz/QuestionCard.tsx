import type { Question } from '../../types/quiz'
import { StaticCode } from '../playground/StaticCode'

interface AnswerState {
  selected: number | boolean
  correct: boolean
}

interface QuestionCardProps {
  question: Question
  answer: AnswerState | null
  onAnswer: (value: number | boolean) => void
}

export function QuestionCard({ question, answer, onAnswer }: QuestionCardProps) {
  const answered = answer !== null

  function choiceClass(idx: number): string {
    if (!answered) return 'quiz-choice'
    const isCorrect = question.kind === 'tf' ? false : idx === (question as { answer: number }).answer
    const isPicked = answer!.selected === idx
    if (isCorrect) return 'quiz-choice quiz-choice--correct'
    if (isPicked && !answer!.correct) return 'quiz-choice quiz-choice--wrong'
    return 'quiz-choice'
  }

  function tfClass(value: boolean): string {
    if (!answered) return 'quiz-choice'
    if (question.kind !== 'tf') return 'quiz-choice'
    if (value === question.answer) return 'quiz-choice quiz-choice--correct'
    if (value === answer!.selected && !answer!.correct) return 'quiz-choice quiz-choice--wrong'
    return 'quiz-choice'
  }

  return (
    <div className="question-card">
      <p className="question-card__prompt">{question.prompt}</p>

      {question.code && (
        <div className="question-card__code">
          <StaticCode code={question.code} />
        </div>
      )}

      <div className="question-card__choices">
        {question.kind === 'tf' ? (
          <>
            <button
              className={tfClass(true)}
              data-testid="quiz-choice"
              disabled={answered}
              onClick={() => !answered && onAnswer(true)}
            >
              True
            </button>
            <button
              className={tfClass(false)}
              data-testid="quiz-choice"
              disabled={answered}
              onClick={() => !answered && onAnswer(false)}
            >
              False
            </button>
          </>
        ) : (
          question.choices.map((choice, idx) => (
            <button
              key={idx}
              className={choiceClass(idx)}
              data-testid="quiz-choice"
              disabled={answered}
              onClick={() => !answered && onAnswer(idx)}
            >
              {choice}
            </button>
          ))
        )}
      </div>

      {answered && (
        <div className="quiz-feedback" data-testid="quiz-feedback">
          <div
            className={`quiz-feedback__verdict ${
              answer!.correct ? 'quiz-feedback__verdict--correct' : 'quiz-feedback__verdict--wrong'
            }`}
          >
            {answer!.correct ? 'Correct!' : 'Incorrect.'}
          </div>
          <div>{question.explanation}</div>
        </div>
      )}
    </div>
  )
}
