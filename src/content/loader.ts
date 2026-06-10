/**
 * Content loading. Markdown is bundled raw via import.meta.glob; quiz and
 * exercise modules are eagerly imported so `tsc` type-checks all content.
 */
import type { Quiz, Exam } from '../types/quiz'
import type { Exercise } from '../types/exercise'

const markdownFiles = import.meta.glob('./tier*/*/lesson.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const quizModules = import.meta.glob('./tier*/*/quiz.ts', {
  import: 'quiz',
  eager: true,
}) as Record<string, Quiz>

const exerciseModules = import.meta.glob('./tier*/*/exercises.ts', {
  import: 'exercises',
  eager: true,
}) as Record<string, Exercise[]>

const examModules = import.meta.glob('./tier*/exam.ts', {
  import: 'exam',
  eager: true,
}) as Record<string, Exam>

export function getLessonMarkdown(lessonId: string): string | undefined {
  return markdownFiles[`./${lessonId}/lesson.md`]
}

export function getLessonQuiz(lessonId: string): Quiz | undefined {
  return quizModules[`./${lessonId}/quiz.ts`]
}

export function getLessonExercises(lessonId: string): Exercise[] {
  return exerciseModules[`./${lessonId}/exercises.ts`] ?? []
}

export function getAllExercises(): Exercise[] {
  return Object.values(exerciseModules).flat()
}

export function getExam(tierId: string): Exam | undefined {
  return examModules[`./${tierId}/exam.ts`]
}
