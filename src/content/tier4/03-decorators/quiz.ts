import type { Quiz } from '../../../types/quiz'

export const quiz: Quiz = {
  lessonId: 'tier4/03-decorators',
  questions: [
    {
      kind: 'mc',
      id: 't4-dec-1',
      prompt: 'When does a class method decorator function run?',
      choices: [
        'Every time the decorated method is called',
        'Once when the class definition is evaluated (at class definition time)',
        'Once when the first instance of the class is created',
        'At compile time — the TypeScript compiler rewrites the method',
      ],
      answer: 1,
      explanation:
        'Decorators run exactly once when the class body is evaluated by the JavaScript runtime — not per-call or per-instance. This is why they\'re great for registration (DI containers, route metadata) but you need to return a wrapper function if you want per-call behavior.',
    },
    {
      kind: 'mc',
      id: 't4-dec-2',
      prompt: 'What does a method decorator return to wrap the method with extra behavior?',
      choices: [
        'A new class that extends the original',
        'A new function that calls the original with `target.apply(this, args)`',
        'A `Proxy` object that intercepts all method calls',
        'The context object with an updated `value` field',
      ],
      answer: 1,
      explanation:
        'Method decorators return a replacement function (or undefined to keep the original). The replacement typically calls the original via `target.apply(this, args)` to preserve the correct `this` binding.',
    },
    {
      kind: 'type-eval',
      id: 't4-dec-3',
      prompt: 'What is `ctx.kind` when decorating a method?',
      code: `function dec(target: Function, ctx: ClassMethodDecoratorContext) {
  console.log(ctx.kind)
}`,
      choices: [`'method'`, `'function'`, `'class'`, `'property'`],
      answer: 0,
      explanation:
        '`ClassMethodDecoratorContext.kind` is always the string literal `\'method\'`. Each decorator context type has a fixed `kind` that identifies what it is decorating.',
    },
    {
      kind: 'mc',
      id: 't4-dec-4',
      prompt: 'How does NestJS\'s `@Get(\'/users\')` know which HTTP method and route to register for a controller method?',
      choices: [
        'NestJS reads the method name and converts it to an HTTP method',
        'The decorator stores metadata on the method using `Reflect.defineMetadata`; NestJS reads it at bootstrap',
        'TypeScript compiles the decorator into a route registration call at build time',
        'The decorator directly registers the route in an Express router when the class is defined',
      ],
      answer: 1,
      explanation:
        'NestJS decorators are thin wrappers that call `Reflect.defineMetadata(key, value, target, propertyKey)`. At bootstrap, NestJS iterates over all registered controllers, reads the metadata, and wires up the Express/Fastify router.',
    },
    {
      kind: 'tf',
      id: 't4-dec-5',
      prompt: 'TypeScript 5 standard decorators require the `experimentalDecorators: true` flag in tsconfig.',
      answer: false,
      explanation:
        'Standard decorators (TS 5 / TC39 Stage 3) are enabled by default — they do NOT need `experimentalDecorators`. The old `experimentalDecorators` flag enables the *legacy* decorator semantics from TS 4 and earlier, which are different from the standard form.',
    },
  ],
}
