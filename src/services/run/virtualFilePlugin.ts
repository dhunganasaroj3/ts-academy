/**
 * esbuild plugin: serve the single playground snippet as the virtual entry
 * module `/main.tsx`. Relative imports are not supported in playground
 * snippets (lessons are single-file by design); bare npm specifiers fall
 * through to the esm.sh plugin.
 */
import type { Plugin } from 'esbuild-wasm'

export const VIRTUAL_ENTRY = '/main.tsx'

export function virtualFilePlugin(code: string): Plugin {
  return {
    name: 'virtual-file',
    setup(build) {
      build.onResolve({ filter: /^\/main\.tsx$/ }, (args) => ({
        path: args.path,
        namespace: 'virtual',
      }))
      // Relative imports from the snippet have nothing to resolve against.
      build.onResolve({ filter: /^\./, namespace: 'virtual' }, (args) => ({
        errors: [
          {
            text: `Cannot import "${args.path}" — playground snippets are single-file. Use npm package imports instead.`,
          },
        ],
      }))
      build.onLoad({ filter: /.*/, namespace: 'virtual' }, () => ({
        contents: code,
        loader: 'tsx',
      }))
    },
  }
}
