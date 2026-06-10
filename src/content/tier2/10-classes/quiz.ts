import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier2/10-classes',
  questions: [
    {
      kind: 'mc',
      id: 't2-cls-1',
      prompt: 'What does the constructor shorthand `constructor(public name: string)` do?',
      choices: [
        'Declares a parameter named `name` but requires manual `this.name = name` assignment',
        'Declares a public class field `name` and assigns it from the constructor argument automatically',
        'Marks `name` as readonly and immutable',
        'Makes the constructor private',
      ],
      answer: 1,
      explanation:
        'The constructor shorthand `public name: string` is equivalent to declaring `public name: string` as a class field AND writing `this.name = name` inside the constructor body. It reduces boilerplate while producing the same JS output.',
    },
    {
      kind: 'tf',
      id: 't2-cls-2',
      prompt: 'TypeScript\'s `private` keyword enforces privacy at runtime — accessing a private field from outside the class throws a JavaScript error.',
      answer: false,
      explanation:
        'TypeScript\'s `private` is erased at compile time. The resulting JavaScript has no runtime enforcement. JavaScript\'s `#privateField` syntax is the real runtime-enforced alternative.',
    },
    {
      kind: 'mc',
      id: 't2-cls-3',
      prompt: 'What is the purpose of `implements` on a class?',
      choices: [
        'It copies all methods from the interface into the class',
        'It lets the class extend the interface at runtime',
        'It is a compile-time check that the class satisfies the interface\'s shape',
        'It prevents the class from being subclassed',
      ],
      answer: 2,
      explanation:
        '`implements` is purely a compile-time assertion. It tells TypeScript "check that this class has all the required members of this interface." It adds no runtime behavior and does not copy any code.',
    },
    {
      kind: 'type-eval',
      id: 't2-cls-4',
      prompt: 'What type does `typeof Animal` refer to?',
      code: `class Animal {
  constructor(public name: string) {}
  speak(): string { return \`\${this.name} speaks\` }
}
// Animal (no typeof) = the instance type
// typeof Animal      = ???`,
      choices: [
        'The instance type — same as `Animal`',
        'The constructor type — what you call with `new`',
        'A string literal type `"Animal"`',
        '`never`',
      ],
      answer: 1,
      explanation:
        '`typeof Animal` refers to the constructor function itself — the thing you call with `new`. It has a `new` signature. `Animal` (without `typeof`) refers to the instance type produced by `new Animal()`.',
    },
    {
      kind: 'mc',
      id: 't2-cls-5',
      prompt: 'An `abstract` class differs from a regular class in which key way?',
      choices: [
        'Abstract classes cannot have concrete methods',
        'Abstract classes cannot be instantiated directly with `new`',
        'Abstract classes are compiled away and only exist in type space',
        'Abstract classes cannot implement interfaces',
      ],
      answer: 1,
      explanation:
        'An abstract class *cannot* be instantiated with `new` — calling `new AbstractClass()` is a compile error. It can have both abstract methods (which subclasses must implement) and concrete methods with shared logic.',
    },
  ],
}
