/**
 * Tiny progress store on useSyncExternalStore, persisted to localStorage on
 * every mutation. No external state library needed.
 */
import { useSyncExternalStore } from 'react'
import { EMPTY_PROGRESS, type ProgressState } from '../../types/progress'

const KEY = 'ts-academy:progress:v1'

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY_PROGRESS
    const parsed = JSON.parse(raw) as ProgressState
    if (parsed.version !== 1) return EMPTY_PROGRESS
    return { ...EMPTY_PROGRESS, ...parsed }
  } catch {
    return EMPTY_PROGRESS
  }
}

let state: ProgressState = load()
const listeners = new Set<() => void>()

function setState(next: ProgressState) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // storage full/unavailable — keep going in-memory
  }
  for (const l of listeners) l()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state)
}

export function getProgress(): ProgressState {
  return state
}

export const progressActions = {
  markLessonRead(lessonId: string) {
    if (state.lessons[lessonId]) return
    setState({
      ...state,
      lessons: { ...state.lessons, [lessonId]: { readAt: new Date().toISOString() } },
    })
  },

  recordQuiz(quizId: string, score: number, total: number) {
    const prev = state.quizzes[quizId]
    setState({
      ...state,
      quizzes: {
        ...state.quizzes,
        [quizId]: {
          bestScore: Math.max(prev?.bestScore ?? 0, score),
          total,
          attempts: (prev?.attempts ?? 0) + 1,
        },
      },
    })
  },

  recordExam(tierId: string, score: number, total: number, passPct: number) {
    const prev = state.exams[tierId]
    const passed = (score / total) * 100 >= passPct
    setState({
      ...state,
      exams: {
        ...state.exams,
        [tierId]: {
          bestScore: Math.max(prev?.bestScore ?? 0, score),
          total,
          passed: (prev?.passed ?? false) || passed,
        },
      },
    })
  },

  recordExerciseAttempt(exerciseId: string, solved: boolean, usedSolution: boolean) {
    const prev = state.exercises[exerciseId]
    setState({
      ...state,
      exercises: {
        ...state.exercises,
        [exerciseId]: {
          solved: (prev?.solved ?? false) || solved,
          usedSolution: (prev?.usedSolution ?? false) || usedSolution,
          attempts: (prev?.attempts ?? 0) + 1,
        },
      },
    })
  },

  importAll(next: ProgressState) {
    if (next?.version !== 1) throw new Error('Unrecognized progress file')
    setState({ ...EMPTY_PROGRESS, ...next })
  },

  resetAll() {
    setState(EMPTY_PROGRESS)
  },
}
