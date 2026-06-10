/**
 * Content validation gate. Checks (without running the app):
 *   1. Manifest ↔ folder sync: every manifest lesson has a folder with
 *      lesson.md (quiz.ts/exercises.ts optional but warned), and every
 *      content folder has a manifest row.
 *   2. lesson.md contains the mandatory "Where you'll see this in real apps"
 *      section and at least one ```ts playground fence.
 *   3. quiz.ts answer indices are within choices range (regex-level check;
 *      tsc does the type-level validation).
 *   4. exercises.ts test code references at least one assertion helper or
 *      @ts-expect-error.
 *
 * Run with --allow-missing to permit lessons that have no folder yet
 * (used before Phase 5 content authoring completes).
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = join(root, 'src', 'content')
const allowMissing = process.argv.includes('--allow-missing')

const errors = []
const warnings = []

/**
 * Count elements of the first `choices: [...]` array in a question block,
 * tracking quote/escape/bracket state so commas inside strings don't count.
 */
function countChoices(block) {
  const start = block.indexOf('choices:')
  if (start === -1) return 0
  const open = block.indexOf('[', start)
  if (open === -1) return 0
  let depth = 0
  let quote = null
  let sawContent = false
  let count = 0
  for (let i = open; i < block.length; i++) {
    const ch = block[i]
    if (quote) {
      if (ch === '\\') i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      sawContent = true
    } else if (ch === '[' || ch === '(' || ch === '{') {
      depth++
    } else if (ch === ')' || ch === '}') {
      depth--
    } else if (ch === ']') {
      depth--
      if (depth === 0) return sawContent ? count + 1 : 0
    } else if (ch === ',' && depth === 1) {
      if (sawContent) count++
      sawContent = false
    } else if (!/\s/.test(ch) && depth >= 1) {
      sawContent = true
    }
  }
  return 0
}

// Parse manifest lesson ids: lesson('tierX', 'slug', ...)
const manifestSrc = readFileSync(join(contentDir, 'manifest.ts'), 'utf8')
const manifestIds = [...manifestSrc.matchAll(/lesson\(\s*'(tier\d)'\s*,\s*'([^']+)'/g)].map(
  (m) => `${m[1]}/${m[2]}`,
)
if (manifestIds.length === 0) errors.push('No lessons found in manifest.ts')

// Collect content folders.
const folderIds = []
for (const tier of readdirSync(contentDir)) {
  const tierPath = join(contentDir, tier)
  if (!/^tier\d$/.test(tier) || !statSync(tierPath).isDirectory()) continue
  for (const slug of readdirSync(tierPath)) {
    const lessonPath = join(tierPath, slug)
    if (statSync(lessonPath).isDirectory()) folderIds.push(`${tier}/${slug}`)
  }
}

// 1. Sync checks
for (const id of manifestIds) {
  if (!folderIds.includes(id)) {
    ;(allowMissing ? warnings : errors).push(`Manifest lesson has no content folder: ${id}`)
  }
}
for (const id of folderIds) {
  if (!manifestIds.includes(id)) errors.push(`Content folder not in manifest: ${id}`)
}

// 2–4. Per-folder checks
for (const id of folderIds) {
  const dir = join(contentDir, id)
  const mdPath = join(dir, 'lesson.md')
  if (!existsSync(mdPath)) {
    errors.push(`${id}: missing lesson.md`)
  } else {
    const md = readFileSync(mdPath, 'utf8')
    if (!/##\s+Where you'll see this in real apps/i.test(md)) {
      errors.push(`${id}: lesson.md missing required "## Where you'll see this in real apps" section`)
    }
    if (!/```(?:ts|tsx|typescript) playground/.test(md)) {
      errors.push(`${id}: lesson.md has no \`\`\`ts playground fence — every lesson needs at least one interactive snippet`)
    }
    if (!/^# /m.test(md)) errors.push(`${id}: lesson.md missing a top-level # title`)
  }

  const quizPath = join(dir, 'quiz.ts')
  if (!existsSync(quizPath)) {
    warnings.push(`${id}: no quiz.ts`)
  } else {
    const quizSrc = readFileSync(quizPath, 'utf8')
    if (!quizSrc.includes(`lessonId: '${id}'`)) {
      errors.push(`${id}: quiz.ts lessonId does not match folder`)
    }
    // Per-question answer-bounds scan for mc/type-eval questions.
    const blocks = quizSrc.split(/kind:\s*'/).slice(1)
    blocks.forEach((block, i) => {
      if (!block.startsWith('mc') && !block.startsWith('type-eval')) return
      const choices = countChoices(block)
      const answerMatch = block.match(/answer:\s*(\d+)/)
      if (answerMatch && choices > 0 && Number(answerMatch[1]) >= choices) {
        errors.push(`${id}: quiz question #${i + 1} answer index ${answerMatch[1]} out of range (${choices} choices)`)
      }
    })
  }

  const exPath = join(dir, 'exercises.ts')
  if (!existsSync(exPath)) {
    warnings.push(`${id}: no exercises.ts`)
  } else {
    const exSrc = readFileSync(exPath, 'utf8')
    if (!exSrc.includes(`lessonId: '${id}'`)) {
      errors.push(`${id}: exercises.ts lessonId does not match folder`)
    }
    const testBlocks = exSrc.match(/testCode:/g) ?? []
    const assertions = exSrc.match(/Expect<|@ts-expect-error|NotEqual</g) ?? []
    if (testBlocks.length > 0 && assertions.length === 0) {
      errors.push(`${id}: exercises testCode never uses Expect/Equal/@ts-expect-error — tests would always pass`)
    }
  }
}

// Exams (warn-only until authored)
for (const tier of ['tier0', 'tier1', 'tier2', 'tier3', 'tier4']) {
  if (!existsSync(join(contentDir, tier, 'exam.ts'))) warnings.push(`${tier}: no exam.ts`)
}

console.log(`Content validation: ${manifestIds.length} manifest lessons, ${folderIds.length} content folders`)
for (const w of warnings) console.log(`  ⚠ ${w}`)
for (const e of errors) console.error(`  ✗ ${e}`)

if (errors.length) {
  console.error(`\n${errors.length} error(s).`)
  process.exit(1)
}
console.log('✓ content OK')
