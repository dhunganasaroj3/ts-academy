/**
 * Type-challenges-style exercise card.
 *
 * Renders a Monaco editor seeded with the exercise's starterCode, a check
 * button that runs validateExercise(), progressive hint reveal, and a solution
 * reveal with an "Apply solution" shortcut.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Editor, { type OnMount } from '@monaco-editor/react'
import ReactMarkdown from 'react-markdown'
import type { Exercise } from '../../types/exercise'
import { monaco } from '../../monaco-env'
import { configureTypeScript } from '../../services/monaco/compiler'
import { validateExercise, type ValidationResult } from '../../services/exercise/validate'
import { useProgress, progressActions } from '../../services/progress/store'
import { useLazyMount } from '../../hooks/useLazyMount'
import { StaticCode } from '../playground/StaticCode'
import './exercise.css'

export interface ExerciseCardProps {
  exercise: Exercise
}

type CheckState = 'idle' | 'checking' | 'done'

const DIFFICULTY_LABELS: Record<Exercise['difficulty'], string> = {
  warmup: 'Warmup',
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const progress = useProgress()
  const exerciseProgress = progress.exercises[exercise.id]
  const isSolved = exerciseProgress?.solved ?? false

  // Editor model & ref
  const uri = useMemo(
    () =>
      monaco.Uri.parse(
        `file:///exercise/${exercise.id.replace(/\//g, '__')}.ts`,
      ),
    [exercise.id],
  )

  const editorRef = useRef<Parameters<OnMount>[0] | null>(null)
  const modelRef = useRef<import('monaco-editor').editor.ITextModel | null>(null)

  // Lazy-mount
  const [containerRef, inView] = useLazyMount<HTMLDivElement>()
  const [activated, setActivated] = useState(false)
  const mounted = activated || inView

  // Check state
  const [checkState, setCheckState] = useState<CheckState>('idle')
  const [result, setResult] = useState<ValidationResult | null>(null)

  // Hints
  const [hintsRevealed, setHintsRevealed] = useState(0)

  // Solution
  const [solutionVisible, setSolutionVisible] = useState(false)
  const usedSolutionRef = useRef(false)

  // Editor height from line count
  const lineCount = exercise.starterCode.split('\n').length
  const editorHeight = Math.max(140, Math.min(420, lineCount * 21 + 24))

  const handleMount: OnMount = useCallback((editor) => {
    editorRef.current = editor
    modelRef.current = editor.getModel()
  }, [])

  useEffect(() => {
    configureTypeScript()
  }, [])

  // Dispose model on unmount
  useEffect(() => {
    return () => {
      modelRef.current?.dispose()
      modelRef.current = null
    }
  }, [])

  const getCurrentCode = () =>
    editorRef.current?.getValue() ?? exercise.starterCode

  const handleCheck = async () => {
    setCheckState('checking')
    setResult(null)
    try {
      const code = getCurrentCode()
      const r = await validateExercise(exercise, code)
      setResult(r)
      setCheckState('done')
      progressActions.recordExerciseAttempt(
        exercise.id,
        r.pass,
        usedSolutionRef.current,
      )
    } catch (err) {
      setResult({
        pass: false,
        problems: [
          {
            message: err instanceof Error ? err.message : String(err),
            inTests: false,
          },
        ],
      })
      setCheckState('done')
    }
  }

  const handleReset = () => {
    editorRef.current?.setValue(exercise.starterCode)
    setResult(null)
    setCheckState('idle')
  }

  const handleHint = () => {
    setHintsRevealed((n) => Math.min(n + 1, exercise.hints.length))
  }

  const handleShowSolution = () => {
    setSolutionVisible(true)
    usedSolutionRef.current = true
  }

  const handleApplySolution = () => {
    editorRef.current?.setValue(exercise.solution)
    setResult(null)
    setCheckState('idle')
  }

  return (
    <div className="exercise-card" data-testid="exercise-card">
      {/* Header */}
      <div className="exercise-card__header">
        <h3 className="exercise-card__title">{exercise.title}</h3>
        <span className={`difficulty-badge difficulty-badge--${exercise.difficulty}`}>
          {DIFFICULTY_LABELS[exercise.difficulty]}
        </span>
        {isSolved && (
          <span className="exercise-card__solved-badge">✓ Solved</span>
        )}
      </div>

      {/* Instructions */}
      <div className="exercise-card__instructions">
        <ReactMarkdown>{exercise.instructions}</ReactMarkdown>
      </div>

      {/* Hints */}
      {hintsRevealed > 0 && (
        <div className="exercise-card__hints">
          <div className="exercise-card__hints-label">Hints</div>
          <ul className="exercise-card__hints-list">
            {exercise.hints.slice(0, hintsRevealed).map((hint, i) => (
              <li key={i} className="exercise-card__hint-item">
                <ReactMarkdown>{hint}</ReactMarkdown>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Monaco Editor */}
      <div className="exercise-card__editor" ref={containerRef}>
        {mounted ? (
          <div style={{ height: editorHeight }}>
            <Editor
              path={uri.toString()}
              defaultLanguage="typescript"
              defaultValue={exercise.starterCode}
              theme="vs-dark"
              onMount={handleMount}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                padding: { top: 10, bottom: 10 },
                lineNumbersMinChars: 3,
                renderLineHighlight: 'none',
                scrollbar: { alwaysConsumeMouseWheel: false },
                overviewRulerLanes: 0,
                fixedOverflowWidgets: true,
              }}
            />
          </div>
        ) : (
          <div onClick={() => setActivated(true)} style={{ cursor: 'text' }}>
            <StaticCode code={exercise.starterCode} />
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="exercise-card__toolbar">
        <button
          className="btn btn--primary"
          onClick={() => void handleCheck()}
          disabled={checkState === 'checking'}
          data-testid="check-exercise"
        >
          {checkState === 'checking' ? 'Checking…' : 'Check'}
        </button>
        <button className="btn btn--ghost" onClick={handleReset}>
          Reset
        </button>
        {hintsRevealed < exercise.hints.length && (
          <button className="btn btn--ghost" onClick={handleHint}>
            Hint {hintsRevealed > 0 ? `(${hintsRevealed}/${exercise.hints.length})` : ''}
          </button>
        )}
        {!solutionVisible && (
          <button
            className="btn btn--ghost"
            onClick={handleShowSolution}
            data-testid="show-solution"
          >
            Show solution
          </button>
        )}
      </div>

      {/* Result */}
      {checkState === 'done' && result && (
        <div className="exercise-card__result">
          {result.pass ? (
            <div className="exercise-card__pass" data-testid="exercise-pass">
              ✓ All checks passed!
            </div>
          ) : (
            <ul className="exercise-card__fail-list">
              {result.problems.map((p, i) => (
                <li key={i} className="exercise-card__fail-item">
                  <span className="exercise-card__fail-message">{p.message}</span>
                  {p.line != null && (
                    <span className="exercise-card__fail-location">
                      {p.inTests ? `Test line ${p.line}` : `Line ${p.line}`}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Solution reveal */}
      {solutionVisible && (
        <div className="exercise-card__solution">
          <div className="exercise-card__solution-label">Solution</div>
          <StaticCode code={exercise.solution} />
          <div className="exercise-card__solution-actions">
            <button
              className="btn btn--ghost"
              onClick={handleApplySolution}
              data-testid="apply-solution"
            >
              Apply solution
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
