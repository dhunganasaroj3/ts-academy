import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier1/10-structural-typing',
  questions: [
    {
      kind: 'tf',
      id: 't1-st-1',
      prompt: 'In TypeScript, two interfaces with exactly the same properties are interchangeable — you can use a value of one where the other is expected.',
      answer: true,
      explanation:
        'TypeScript uses structural (duck) typing: compatibility is determined entirely by shape. If two interfaces declare the same properties with the same types, a value satisfying one automatically satisfies the other.',
    },
    {
      kind: 'mc',
      id: 't1-st-2',
      prompt: 'Which of these triggers an excess property check error?',
      code: `interface Widget { label: string }
declare function render(w: Widget): void`,
      choices: [
        '`const w = { label: "Click me", id: 1 }; render(w)`',
        '`render({ label: "Click me", id: 1 })`',
        'Both of the above',
        'Neither — TypeScript never checks extra properties',
      ],
      answer: 1,
      explanation:
        'Excess property checking applies to *fresh object literals* passed directly to a function or assignment. When you first assign to a variable (`const w = ...`), the variable is typed structurally (extra properties allowed), so passing `w` through afterwards does not trigger the check.',
    },
    {
      kind: 'type-eval',
      id: 't1-st-3',
      prompt: 'Does this code produce a TypeScript error?',
      code: `class Dog { name = 'Rex' }
class Cat { name = 'Mittens' }

function pet(animal: Dog): void { console.log(animal.name) }

const c = new Cat()
pet(c)`,
      choices: [
        'Yes — Cat and Dog are different classes',
        'No — Cat has the same shape as Dog, so it is assignable',
        'Yes — pet only accepts instances created with `new Dog()`',
        'No — but only because both extend Object',
      ],
      answer: 1,
      explanation:
        'TypeScript does not care that `c` is a `Cat` instance. Both `Dog` and `Cat` have a single property `name: string`, so they are structurally identical. `Cat` satisfies the `Dog` shape and the call is valid.',
    },
    {
      kind: 'mc',
      id: 't1-st-4',
      prompt: 'Why does passing an object through a variable bypass excess property checking?',
      choices: [
        'Variables are automatically cast to the target type',
        'The variable\'s type is the union of all possible shapes',
        'TypeScript trusts that if you\'ve already assigned the value to a variable you are aware of the extra properties',
        'Excess property checking only works on `const` declarations',
      ],
      answer: 2,
      explanation:
        'The design intent is: a fresh literal (like `{ label: "x", extra: 1 }`) inside a function call probably means a typo. But if you explicitly assigned it to `const w = { label: "x", extra: 1 }`, you knew the shape — TypeScript trusts that and only checks the structural minimum.',
    },
    {
      kind: 'mc',
      id: 't1-st-5',
      prompt: 'You have `type UserId = number` and `type ProductId = number`. TypeScript allows passing a `UserId` where a `ProductId` is expected. What technique prevents this?',
      choices: [
        'Enums',
        'Readonly modifiers',
        'Branded (nominal) types — adding a phantom marker property',
        'Index signatures',
      ],
      answer: 2,
      explanation:
        'Since `UserId` and `ProductId` are both just `number` structurally, they are interchangeable. Branded types add a phantom `readonly _brand: "UserId"` property that makes the shapes differ, forcing TypeScript to reject accidental mixing. This is covered in the tier 3 branded types lesson.',
    },
  ],
}
