/**
 * End-to-end smoke test (plain Playwright script, no test-runner).
 *
 *   node e2e/smoke.spec.mjs [baseUrl]
 *
 * Defaults to http://localhost:5173. Asserts the core loop: home renders →
 * lesson renders with live playground → Run produces console output → quiz
 * answer persists → exercise check passes with the solution → progress
 * survives reload.
 */
import { chromium } from 'playwright'

const BASE = (process.argv[2] ?? 'http://localhost:5173').replace(/\/$/, '') + '/'
const LESSON = `${BASE}#/lesson/tier1/03-literal-types`

let failures = 0
function check(name, ok, extra = '') {
  console.log(`${ok ? '✓' : '✗'} ${name}${extra ? ` — ${extra}` : ''}`)
  if (!ok) failures++
}

const browser = await chromium.launch()
const page = await browser.newPage()
page.setDefaultTimeout(30000)

// ── Home ──
await page.goto(BASE)
await page.waitForSelector('[data-testid="sidebar"]')
check('home renders sidebar', true)
check(
  'home shows tier sections',
  (await page.locator('.home__tier').count()) === 5,
)

// ── Lesson with playground ──
await page.goto(LESSON)
await page.waitForSelector('h1:has-text("Literal Types")')
check('lesson markdown renders', true)

const playgrounds = page.locator('[data-testid="playground"]')
check('lesson has playground fences', (await playgrounds.count()) >= 2)

// Scroll the first playground into view → lazy-mounts Monaco.
const first = playgrounds.first()
await first.scrollIntoViewIfNeeded()
await page.waitForSelector('[data-testid="playground"] .monaco-editor', { timeout: 60000 })
check('monaco editor mounts', true)

// Run it and expect console output (seed code logs or errors visibly).
await first.locator('[data-testid="run-button"]').click()
await page.waitForSelector('[data-testid="console-panel"] .console-line', { timeout: 60000 })
const lineCount = await first.locator('.console-line').count()
check('run produces console output', lineCount > 0, `${lineCount} lines`)

// Type errors appear as markers: poll the live monaco instance (the TS
// worker validates asynchronously after mount).
let markerCount = 0
try {
  await page.waitForFunction(
    () => {
      const m = globalThis.__monaco
      return m && m.editor.getModelMarkers({}).filter((mk) => mk.severity >= 8).length > 0
    },
    { timeout: 30000 },
  )
  markerCount = await page.evaluate(
    () => globalThis.__monaco.editor.getModelMarkers({}).filter((mk) => mk.severity >= 8).length,
  )
} catch {
  // fall through with markerCount = 0
}
check('TS worker produces diagnostics for seeded error', markerCount > 0, `${markerCount} error markers`)

// ── Quiz ──
const quizOption = page.locator('.quiz [data-testid="quiz-choice"]').first()
if (await quizOption.count()) {
  await quizOption.scrollIntoViewIfNeeded()
  await quizOption.click()
  await page.waitForSelector('.quiz [data-testid="quiz-feedback"]')
  check('quiz gives instant feedback', true)
} else {
  check('quiz gives instant feedback', false, 'no quiz choices found')
}

// ── Exercise: paste solution, check, expect pass ──
const exercise = page.locator('[data-testid="exercise-card"]').first()
if (await exercise.count()) {
  await exercise.scrollIntoViewIfNeeded()
  // Replace editor content with the revealed solution via the solution button.
  await exercise.locator('[data-testid="show-solution"]').click()
  await exercise.locator('[data-testid="apply-solution"]').click()
  await exercise.locator('[data-testid="check-exercise"]').click()
  await page.waitForSelector('[data-testid="exercise-pass"]', { timeout: 60000 })
  check('exercise passes with solution', true)
} else {
  check('exercise passes with solution', false, 'no exercise card found')
}

// ── Progress persistence ──
await page.locator('[data-testid="mark-complete"]').scrollIntoViewIfNeeded()
await page.locator('[data-testid="mark-complete"]').click()
await page.reload()
await page.waitForSelector('[data-testid="mark-complete"]')
const completeText = await page.locator('[data-testid="mark-complete"]').textContent()
check('lesson completion persists across reload', completeText?.includes('Completed') ?? false)

const pct = await page.locator('[data-testid="overall-progress"]').textContent()
check('overall progress updates', pct !== '0%', pct ?? '')

await browser.close()
console.log(failures === 0 ? '\nSMOKE PASS' : `\nSMOKE FAIL (${failures})`)
process.exit(failures === 0 ? 0 : 1)
