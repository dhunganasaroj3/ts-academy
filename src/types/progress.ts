/** Progress persistence schema — localStorage key ts-academy:progress:v1. */

export interface LessonProgress {
  readAt: string // ISO date
}

export interface QuizProgress {
  bestScore: number
  total: number
  attempts: number
}

export interface ExamProgress {
  bestScore: number
  total: number
  passed: boolean
}

export interface ExerciseProgress {
  solved: boolean
  usedSolution: boolean
  attempts: number
}

export interface ProgressState {
  version: 1
  lessons: Record<string, LessonProgress>
  quizzes: Record<string, QuizProgress>
  exams: Record<string, ExamProgress>
  exercises: Record<string, ExerciseProgress>
}

export const EMPTY_PROGRESS: ProgressState = {
  version: 1,
  lessons: {},
  quizzes: {},
  exams: {},
  exercises: {},
}
