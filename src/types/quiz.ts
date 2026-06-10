/** Quiz content types. Authored in each lesson folder's quiz.ts. */

interface QuestionBase {
  id: string
  prompt: string
  /** Optional TS snippet rendered above the choices. */
  code?: string
  /** Shown after answering, right or wrong. Explain the WHY. */
  explanation: string
}

export interface McQuestion extends QuestionBase {
  kind: 'mc'
  choices: string[]
  /** Index into choices. */
  answer: number
}

/** "What does this type evaluate to?" — code is required. */
export interface TypeEvalQuestion extends QuestionBase {
  kind: 'type-eval'
  code: string
  choices: string[]
  answer: number
}

export interface TfQuestion extends QuestionBase {
  kind: 'tf'
  answer: boolean
}

export type Question = McQuestion | TypeEvalQuestion | TfQuestion

export interface Quiz {
  lessonId: string
  questions: Question[]
}

/** Tier exams reuse Question; sampled at render time if larger than `ask`. */
export interface Exam {
  tierId: string
  title: string
  /** How many questions a single attempt asks (pool may be larger). */
  ask: number
  passPct: number
  questions: Question[]
}
