import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/01-declaration-merging',
  questions: [
    {
      kind: 'type-eval',
      id: 't4-dm-1',
      prompt: 'What does the merged `Window` have after both declarations?',
      code: `interface Window { innerWidth: number }
interface Window { analytics: () => void }
type Keys = keyof Window`,
      choices: [
        `'innerWidth'`,
        `'analytics'`,
        `'innerWidth' | 'analytics'`,
        `never`,
      ],
      answer: 2,
      explanation:
        'Both interface declarations merge — `Window` ends up with every property from both blocks. `keyof` then produces the union of all keys.',
    },
    {
      kind: 'mc',
      id: 't4-dm-2',
      prompt: 'A library ships `interface PluginRegistry {}`. Your plugin needs to add a key. What should you do?',
      choices: [
        'Redefine `type PluginRegistry` with the new key',
        'Declare `interface PluginRegistry` again in your file with just your key',
        'Copy-paste the original interface and add your key',
        'Use `extends PluginRegistry` and cast to the parent',
      ],
      answer: 1,
      explanation:
        'Declaring `interface PluginRegistry` again in your file merges with the library\'s declaration — your key is added without touching the original source. `type` cannot merge; copy-pasting duplicates maintenance burden.',
    },
    {
      kind: 'tf',
      id: 't4-dm-3',
      prompt: '`type Config = { a: 1 }` followed by another `type Config = { b: 2 }` in the same scope will merge both properties, just like interface merging.',
      answer: false,
      explanation:
        '`type` aliases do not merge. A duplicate `type` name in the same scope is always a compile error (Duplicate identifier). Only `interface` supports declaration merging.',
    },
    {
      kind: 'mc',
      id: 't4-dm-4',
      prompt: 'What does merging a `namespace` into a `function` model?',
      choices: [
        'A class with static methods',
        'A function that also has named properties attached to it (the common JS pattern)',
        'A module with default export',
        'Overloaded function signatures',
      ],
      answer: 1,
      explanation:
        'JavaScript functions are objects; libraries like Express attach properties to their export (`express.json()`, `express.Router()`). A namespace merged with a function lets TypeScript model exactly this pattern.',
    },
    {
      kind: 'type-eval',
      id: 't4-dm-5',
      prompt: 'Which property does `merged` NOT have?',
      code: `interface merged { x: number }
interface merged { y: string }
declare const merged: merged`,
      choices: ['x', 'y', 'Both x and y exist', 'Neither exists'],
      answer: 2,
      explanation:
        'Both properties exist — the two interface declarations merge. `merged.x` is `number` and `merged.y` is `string`.',
    },
  ],
}
