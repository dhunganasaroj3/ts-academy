/**
 * Load every lesson route + every exam route and assert: no page errors, the
 * lesson heading renders, and at least one playground block exists per lesson.
 *
 *   node e2e/sweep.mjs [baseUrl]
 */
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'

const BASE = (process.argv[2] ?? 'http://localhost:5173').replace(/\/$/, '') + '/'

const manifest = readFileSync(new URL('../src/content/manifest.ts', import.meta.url), 'utf8')
const lessons = [...manifest.matchAll(/lesson\(\s*'(tier\d)'\s*,\s*'([^']+)'/g)].map(
  (m) => `${m[1]}/${m[2]}`,
)

const browser = await chromium.launch()
const page = await browser.newPage()
page.setDefaultTimeout(20000)

const pageErrors = []
page.on('pageerror', (e) => pageErrors.push(String(e)))

let failures = 0
for (const id of lessons) {
  pageErrors.length = 0
  try {
    await page.goto(`${BASE}#/lesson/${id}`)
    await page.waitForSelector('.markdown h1')
    const playgrounds = await page.locator('[data-testid="playground"]').count()
    const quiz = await page.locator('.quiz').count()
    const problems = []
    if (playgrounds === 0) problems.push('no playground')
    if (quiz === 0) problems.push('no quiz')
    if (pageErrors.length) problems.push(`pageerror: ${pageErrors[0].slice(0, 120)}`)
    if (problems.length) {
      failures++
      console.log(`✗ ${id} — ${problems.join('; ')}`)
    } else {
      console.log(`✓ ${id} (${playgrounds} playgrounds)`)
    }
  } catch (err) {
    failures++
    console.log(`✗ ${id} — ${String(err).slice(0, 140)}`)
  }
}

for (const tier of ['tier0', 'tier1', 'tier2', 'tier3', 'tier4']) {
  pageErrors.length = 0
  try {
    await page.goto(`${BASE}#/exam/${tier}`)
    await page.waitForSelector('button:has-text("Start")', { timeout: 15000 })
    if (pageErrors.length) throw new Error(pageErrors[0])
    console.log(`✓ exam ${tier}`)
  } catch (err) {
    failures++
    console.log(`✗ exam ${tier} — ${String(err).slice(0, 140)}`)
  }
}

await browser.close()
console.log(failures === 0 ? `\nSWEEP PASS (${lessons.length} lessons + 5 exams)` : `\nSWEEP FAIL (${failures})`)
process.exit(failures === 0 ? 0 : 1)
