/**
 * Lesson markdown renderer. Code-fence dispatch:
 *
 *   ```ts              → static colorized block
 *   ```ts playground   → editable, runnable EmbeddedPlayground
 *   ```ts playground npm → playground that imports npm packages (online badge)
 *
 * react-markdown exposes the fence meta string on node.data.meta.
 */
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { EmbeddedPlayground } from '../playground/EmbeddedPlayground'
import { StaticCode } from '../playground/StaticCode'
import './markdown.css'

interface CodeNode {
  data?: { meta?: string | null }
}

export function MarkdownDoc({ markdown }: { markdown: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, className, children }) {
            const meta = (node as CodeNode | undefined)?.data?.meta ?? ''
            const langMatch = /language-(\w+)/.exec(className ?? '')
            const code = String(children)
            // Inline code has no language class.
            if (!langMatch) return <code className="inline-code">{children}</code>
            const lang = langMatch[1]
            if ((lang === 'ts' || lang === 'tsx' || lang === 'typescript') && /\bplayground\b/.test(meta)) {
              return <EmbeddedPlayground code={code} usesNpm={/\bnpm\b/.test(meta)} />
            }
            return <StaticCode code={code.replace(/\n$/, '')} language={normalizeLang(lang)} />
          },
          // Fenced blocks arrive wrapped in <pre><code>; our components bring
          // their own containers, so unwrap the pre.
          pre({ children }) {
            return <>{children}</>
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  )
}

function normalizeLang(lang: string): string {
  switch (lang) {
    case 'ts':
    case 'tsx':
      return 'typescript'
    case 'js':
    case 'jsx':
      return 'javascript'
    default:
      return lang
  }
}
