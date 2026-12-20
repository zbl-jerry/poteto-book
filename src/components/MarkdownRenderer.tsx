import { useEffect, useId, useMemo, useState, type ReactNode } from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import hljs from 'highlight.js/lib/core'
import typescript from 'highlight.js/lib/languages/typescript'
import javascript from 'highlight.js/lib/languages/javascript'
import python from 'highlight.js/lib/languages/python'
import rust from 'highlight.js/lib/languages/rust'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import yaml from 'highlight.js/lib/languages/yaml'
import sql from 'highlight.js/lib/languages/sql'
import go from 'highlight.js/lib/languages/go'
import xml from 'highlight.js/lib/languages/xml'
import css from 'highlight.js/lib/languages/css'
import markdownLang from 'highlight.js/lib/languages/markdown'
import diff from 'highlight.js/lib/languages/diff'
import ini from 'highlight.js/lib/languages/ini'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import {
  Check,
  Copy,
  Info,
  Lightbulb,
  AlertTriangle,
  AlertOctagon,
  Sparkles,
  Maximize2,
  X,
  ExternalLink,
} from 'lucide-react'
import type { ThemeMode } from './BookLayout'
import { CopyButton } from './CopyButton'

hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('tsx', typescript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('jsx', javascript)
hljs.registerLanguage('py', python)
hljs.registerLanguage('python', python)
hljs.registerLanguage('rs', rust)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('sh', bash)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('shell', bash)
hljs.registerLanguage('zsh', bash)
hljs.registerLanguage('json', json)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('yml', yaml)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('go', go)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('css', css)
hljs.registerLanguage('md', markdownLang)
hljs.registerLanguage('markdown', markdownLang)
hljs.registerLanguage('diff', diff)
hljs.registerLanguage('toml', ini)
hljs.registerLanguage('ini', ini)
hljs.registerLanguage('dockerfile', dockerfile)

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'section'
}

export function extractToc(md: string): TocHeading[] {
  const lines = md.split('\n')
  const headings: TocHeading[] = []
  const seen = new Map<string, number>()
  let inFence = false

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (line.startsWith('```') || line.startsWith('~~~')) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line)
    if (!match) continue
    const level = match[1].length as 2 | 3
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_~]/g, '')
      .trim()
    if (!text) continue
    const base = slugifyHeading(text)
    const count = seen.get(base) || 0
    seen.set(base, count + 1)
    const id = count === 0 ? base : `${base}-${count}`
    headings.push({ id, text, level })
  }
  return headings
}

function flattenText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(flattenText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    return flattenText((node as { props?: { children?: ReactNode } }).props?.children)
  }
  return ''
}

function MermaidBlock({ code, theme }: { code: string; theme: ThemeMode }) {
  const uid = useId().replace(/:/g, '')
  const [svg, setSvg] = useState<string>('')
  const [err, setErr] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let alive = true
    setErr(null)
    import('mermaid')
      .then(async (mod) => {
        const mermaid = mod.default
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: theme === 'dark' ? 'dark' : 'neutral',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif',
        })
        const { svg: rendered } = await mermaid.render(`mmd-${uid}-${theme}`, code)
        if (alive) setSvg(rendered)
      })
      .catch((e: Error) => {
        if (alive) setErr(e.message || 'Mermaid 渲染失败')
      })
    return () => {
      alive = false
    }
  }, [code, theme, uid])

  if (err) {
    return (
      <div className="my-5 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 overflow-x-auto">
        <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-2">
          mermaid（源码模式）
        </div>
        <pre className="text-xs font-mono-code text-[var(--code-ink)] m-0">{code}</pre>
      </div>
    )
  }

  return (
    <>
      <div className="my-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-[11px] font-mono-code text-[var(--subtle)]">
          <span>Mermaid 架构图</span>
          {svg && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex items-center gap-1 hover:text-[var(--ink)] cursor-pointer transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>放大查看</span>
            </button>
          )}
        </div>
        <div className="p-4 overflow-x-auto flex justify-center">
          {svg ? (
            <div
              className="max-w-full [&>svg]:max-w-full [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="py-6 text-xs text-[var(--subtle)] font-mono-code">
              正在渲染架构图…
            </div>
          )}
        </div>
      </div>

      {expanded && svg && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[90vh] overflow-auto rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="sticky top-0 float-right p-1.5 rounded-lg bg-[var(--surface-2)] text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
              aria-label="关闭大图"
            >
              <X className="w-4 h-4" />
            </button>
            <div
              className="flex justify-center pt-2 [&>svg]:max-w-full [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      )}
    </>
  )
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false)

  const highlighted = useMemo(() => {
    const lang = language.toLowerCase()
    try {
      if (lang && hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
      }
      return hljs.highlightAuto(code).value
    } catch {
      return null
    }
  }, [code, language])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <div className="my-5 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] bg-[var(--surface-2)]/70 text-[11px] font-mono-code text-[var(--subtle)]">
        <span className="uppercase tracking-wider">{language || 'text'}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-600">已复制</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto m-0 text-[13px] leading-relaxed font-mono-code">
        {highlighted !== null ? (
          <code className="hljs" dangerouslySetInnerHTML={{ __html: highlighted }} />
        ) : (
          <code className="hljs">{code}</code>
        )}
      </pre>
    </div>
  )
}

const ALERT_STYLES: Record<
  string,
  { label: string; icon: typeof Info; border: string; bg: string; titleColor: string }
> = {
  NOTE: {
    label: '说明',
    icon: Info,
    border: 'border-sky-500/60',
    bg: 'bg-sky-500/8',
    titleColor: 'text-sky-600 dark:text-sky-400',
  },
  TIP: {
    label: '实践建议',
    icon: Lightbulb,
    border: 'border-emerald-500/60',
    bg: 'bg-emerald-500/8',
    titleColor: 'text-emerald-700 dark:text-emerald-400',
  },
  IMPORTANT: {
    label: '核心要点',
    icon: Sparkles,
    border: 'border-violet-500/60',
    bg: 'bg-violet-500/8',
    titleColor: 'text-violet-700 dark:text-violet-400',
  },
  WARNING: {
    label: '注意',
    icon: AlertTriangle,
    border: 'border-amber-500/70',
    bg: 'bg-amber-500/10',
    titleColor: 'text-amber-700 dark:text-amber-400',
  },
  CAUTION: {
    label: '警示',
    icon: AlertOctagon,
    border: 'border-rose-500/70',
    bg: 'bg-rose-500/10',
    titleColor: 'text-rose-700 dark:text-rose-400',
  },
}

interface MarkdownRendererProps {
  content: string
  theme: ThemeMode
  onNavigate: (to: string) => void
}

export function MarkdownRenderer({ content, theme, onNavigate }: MarkdownRendererProps) {
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string } | null>(null)

  // Track heading IDs identically to extractToc
  const headingCounter = new Map<string, number>()
  const nextHeadingId = (text: string) => {
    const base = slugifyHeading(text)
    const count = headingCounter.get(base) || 0
    headingCounter.set(base, count + 1)
    return count === 0 ? base : `${base}-${count}`
  }

  const components: Components = {
    h2: ({ children }) => {
      const text = flattenText(children).trim()
      const id = nextHeadingId(text)
      return <h2 id={id}>{children}</h2>
    },
    h3: ({ children }) => {
      const text = flattenText(children).trim()
      const id = nextHeadingId(text)
      return <h3 id={id}>{children}</h3>
    },
    pre: ({ children }) => <>{children}</>,
    code: ({ className, children, ...rest }) => {
      const match = /language-([^\s]+)/.exec(className || '')
      const raw = String(children).replace(/\n$/, '')
      const isBlock = Boolean(match) || raw.includes('\n')
      if (!isBlock) {
        return (
          <code className={className} {...rest}>
            {children}
          </code>
        )
      }
      const lang = (match?.[1] || '').toLowerCase()
      if (lang === 'prompt') {
        return (
          <div className="my-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 sm:px-5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                提示词
              </span>
              <CopyButton text={raw} label="复制提示词" />
            </div>
            <div className="whitespace-pre-wrap text-[0.95em]">{raw}</div>
          </div>
        )
      }
      if (lang === 'mermaid') {
        return <MermaidBlock code={raw} theme={theme} />
      }
      return <CodeBlock language={lang} code={raw} />
    },
    table: ({ children }) => (
      <div className="my-6 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table>{children}</table>
      </div>
    ),
    blockquote: ({ children }) => {
      const text = flattenText(children).trim()
      const alertMatch = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i.exec(text)
      if (alertMatch) {
        const key = alertMatch[1].toUpperCase()
        const cfg = ALERT_STYLES[key]
        const Icon = cfg.icon
        const cleaned = text.replace(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i, '')
        return (
          <div className={`my-5 rounded-xl border-l-4 ${cfg.border} ${cfg.bg} px-4 py-3.5`}>
            <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1.5 ${cfg.titleColor}`}>
              <Icon className="w-4 h-4 shrink-0" />
              <span>{cfg.label}</span>
            </div>
            <div className="text-[0.94em] leading-relaxed text-[var(--ink-2)] whitespace-pre-line">
              {cleaned}
            </div>
          </div>
        )
      }
      return <blockquote>{children}</blockquote>
    },
    img: ({ src, alt }) => {
      if (!src) return null
      const resolvedSrc = src.startsWith('/notes/')
        ? `.${src}`
        : src
      return (
        <figure className="my-6">
          <img
            src={resolvedSrc}
            alt={alt || ''}
            loading="lazy"
            onClick={() => setLightboxSrc({ src: resolvedSrc, alt: alt || '' })}
            className="max-w-full mx-auto rounded-xl border border-[var(--border)] shadow-sm cursor-zoom-in hover:opacity-95 transition-opacity"
          />
          {alt && (
            <figcaption className="mt-2 text-center text-xs text-[var(--subtle)]">
              {alt}
            </figcaption>
          )}
        </figure>
      )
    },
    a: ({ href, children }) => {
      if (!href) return <>{children}</>
      // Rewrite internal /notes/<series>/<chapter> or /notes/<series> links
      const notesChapter = /^\/notes\/([^/#?]+)\/([^/#?]+)$/.exec(href)
      if (notesChapter) {
        const target = `/library/${notesChapter[1]}/${notesChapter[2]}`
        return (
          <a
            href={`#${target}`}
            onClick={(e) => {
              e.preventDefault()
              onNavigate(target)
            }}
          >
            {children}
          </a>
        )
      }
      const notesSeries = /^\/notes\/([^/#?]+)\/?$/.exec(href)
      if (notesSeries) {
        const target = `/library/${notesSeries[1]}`
        return (
          <a
            href={`#${target}`}
            onClick={(e) => {
              e.preventDefault()
              onNavigate(target)
            }}
          >
            {children}
          </a>
        )
      }
      if (href.startsWith('#')) {
        return <a href={href}>{children}</a>
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-baseline gap-0.5"
        >
          <span>{children}</span>
          <ExternalLink className="w-3 h-3 inline shrink-0 opacity-70" />
        </a>
      )
    },
  }

  return (
    <>
      <div className="md-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {content}
        </ReactMarkdown>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            className="fixed top-4 right-4 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            aria-label="关闭图片预览"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc.src}
            alt={lightboxSrc.alt}
            className="max-w-[94vw] max-h-[90vh] rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
