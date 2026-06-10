# Lesson Authoring Contract

Every lesson lives at `src/content/<tierId>/<slug>/` with exactly three files.
The exemplars to copy are `src/content/tier1/03-literal-types/` (beginner style)
and `src/content/tier3/06-template-literal-types/` (advanced style). **Read both
before writing anything.**

The lesson list (ids, titles, real-world tags) is fixed in
`src/content/manifest.ts` — do not add, rename or re-order lessons.

## 1. `lesson.md`

Structure (in order):

1. `# <Title>` — must match the manifest title.
2. Opening paragraph that connects to what a **JavaScript developer already
   knows** ("In JS you'd write X — TS lets you…").
3. Concept sections (`##`) interleaving prose with code fences:
   - ` ```ts ` → static highlighted block (non-interactive, for short fragments)
   - ` ```ts playground ` → **interactive editor** (editable, type-checked, runnable).
     At least one per lesson; 3–6 is the sweet spot.
   - ` ```ts playground npm ` → playground that imports npm packages via esm.sh
     (online required — use only where the lesson is about a library, e.g. zod).
4. **Mandatory section, exact heading:** `## Where you'll see this in real apps`
   — 4–6 bullets naming concrete real-world usage (libraries, app patterns).
   This is the user's top request: which type is used where in real life.
5. `## Recap` — 3–5 bullet summary.

Playground snippet rules:
- Self-contained single file. No relative imports. npm imports only with the `npm` meta.
- End with a `console.log(...)` so ▶ Run visibly does something.
- Intentional type errors are GOOD teaching ("hover the error, then fix it") —
  esbuild strips types so the snippet still runs. Just avoid snippets that
  *crash at runtime* unless that's the point.
- Use `declare function f(...): void` for stand-ins you don't want to implement.

Tone: direct, practical, second person. The learner knows JavaScript well.
Explain WHY a feature exists before HOW. Use the manifest's `realWorldTags` as
inspiration for examples.

## 2. `quiz.ts`

```ts
import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: '<tierId>/<slug>',   // MUST match the folder
  questions: [ /* 4–6 questions */ ],
}
```

- Question kinds: `mc`, `type-eval` ("What does this type evaluate to?" — `code`
  required), `tf`. Mix them; at least one `type-eval` per lesson from tier1 up.
- `answer` is the INDEX into `choices` (or boolean for `tf`). Double-check it.
- `explanation` is mandatory and must explain the why, not restate the answer.
- Unique `id` per question, prefix with a lesson shorthand (e.g. `t2-du-1`).
- Escaping: if `code` contains backticks, write the field as a template literal
  and escape inner backticks as `` \` `` and `${` as `\${`.

## 3. `exercises.ts`

```ts
import type { Exercise } from '../../../types/exercise'

export const exercises: Exercise[] = [ /* 1–3 exercises */ ]
```

- `id`: `'<tierId>/<slug>/exN'`, `lessonId` must match folder.
- `starterCode`: broken/incomplete code the learner edits. Should show red
  squiggles or fail the tests as-given.
- `testCode`: appended at check time. Use the AMBIENT helpers (no imports):
  `Expect<Equal<X, Y>>`, `NotEqual`, `IsAny`, plus value-level assignments and
  `// @ts-expect-error` lines for "this must be rejected" checks.
  Passing = the combined file has ZERO TypeScript diagnostics.
- `hints`: 2–3, gentlest first; last hint may be near-spoiler.
- `solution`: complete replacement for starterCode that passes the tests.
  MENTALLY TYPE-CHECK starterCode+testCode (must fail) and solution+testCode
  (must pass) before moving on.
- Difficulty ladder: `warmup` | `easy` | `medium` | `hard`. Tier 0–1 mostly
  warmup/easy; tier 3–4 medium/hard, type-challenges style.
- The checker forbids `any`, `@ts-ignore`, `@ts-expect-error` in the LEARNER's
  code — don't write exercises whose intended solution needs them.

## 4. Tier exam — `src/content/<tierId>/exam.ts`

```ts
import type { Exam } from '../../types/quiz'

export const exam: Exam = {
  tierId: '<tierId>',
  title: 'Tier N Exam — <Tier Title>',
  ask: 15,        // questions per attempt
  passPct: 80,
  questions: [ /* 15–20, spanning EVERY lesson in the tier */ ],
}
```

## 5. Acceptance gates (run from the project root, must both pass)

```sh
node scripts/validate-content.mjs --allow-missing
npx tsc -p tsconfig.app.json --noEmit
```

Fix everything they report before finishing. Do NOT run `pnpm build` (other
agents are working in parallel; build contention).
Never touch files outside `src/content/<your tier>/`.
