/** Type-challenges-style exercise types. Authored in each lesson folder's exercises.ts. */

export type Difficulty = 'warmup' | 'easy' | 'medium' | 'hard'

export interface Exercise {
  id: string
  lessonId: string
  title: string
  difficulty: Difficulty
  /** Markdown. State the goal and the rules (e.g. "no any"). */
  instructions: string
  /** What the learner edits. Contains the broken/incomplete types. */
  starterCode: string
  /**
   * Appended fresh at check time (learner cannot weaken it). Use the ambient
   * helpers: Expect, Equal, NotEqual, IsAny — plus value-level calls.
   */
  testCode: string
  /** Progressive reveal, gentlest first. */
  hints: string[]
  /** Full working replacement for starterCode. */
  solution: string
}
