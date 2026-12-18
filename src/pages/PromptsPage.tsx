import { useMemo, useState } from 'react'
import { ArrowLeft, ExternalLink, Heart, Eye, Search } from 'lucide-react'
import promptsData from '../data/prompts.json'
import type { PromptItem } from '../types'
import { CopyButton } from '../components/CopyButton'

const prompts = promptsData as PromptItem[]

export function PromptsListPage({ onNavigate }: { onNavigate: (to: string) => void }) {
  const [category, setCategory] = useState('全部')
  const [sortBy, setSortBy] = useState<'likes' | 'date'>('likes')
  const [filter, setFilter] = useState('')

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of prompts) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1)
    }
    return ['全部', ...Array.from(counts.keys())]
  }, [])

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase()
    return prompts
      .filter((p) => (category === '全部' ? true : p.category === category))
      .filter((p) => {
        if (!q) return true
        return `${p.title} ${p.titleEn} ${p.summary} ${p.verbatim} ${p.category}`
          .toLowerCase()
          .includes(q)
      })
      .sort((a, b) =>
        sortBy === 'likes' ? b.likesNum - a.likesNum : (b.date || '').localeCompare(a.date || '')
      )
  }, [category, sortBy, filter])

  return (
    <div className="max-w-[900px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-7">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          VOLUME II · X 提示词与教学帖全集（{prompts.length} 条）
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          提示词与教学帖全集
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          收录 Lauren Tan (@poteto) 在 X 发布的 {prompts.length} 条精选提示词、工程纪律与教学原帖（持续追踪更新至 2026-12-17）。支持按主题筛选、按热度或时间排序，点击任意条目查看深度译解与完整英文原帖。
        </p>
      </header>

      {/* Filter & Sort Controls */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-[var(--subtle)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="筛选提示词、关键词或英文原文…"
              className="w-full pl-8 pr-3 py-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--ink)] placeholder:text-[var(--subtle)] outline-none focus:border-[var(--ink)]"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono-code">
            <span className="text-[var(--subtle)] mr-1">排序：</span>
            <button
              type="button"
              onClick={() => setSortBy('likes')}
              className={`px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors ${
                sortBy === 'likes'
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
              }`}
            >
              按点赞热度
            </button>
            <button
              type="button"
              onClick={() => setSortBy('date')}
              className={`px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors ${
                sortBy === 'date'
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
              }`}
            >
              按发布时间
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer border ${
                category === cat
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-medium'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Scannable Editorial List */}
      <div className="space-y-3">
        {filtered.map((p) => (
          <div
            key={p.slug}
            className="rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-code text-[var(--subtle)]">
                <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                  {p.category}
                </span>
                <span>{p.date}</span>
                {p.likes && (
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3 h-3" /> {p.likes}
                  </span>
                )}
                {p.views && (
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {p.views}
                  </span>
                )}
              </div>
              {p.verbatim && <CopyButton text={p.verbatim} label="复制原文" />}
            </div>

            <button
              type="button"
              onClick={() => onNavigate(`/prompts/${p.slug}`)}
              className="block w-full text-left group cursor-pointer space-y-1.5"
            >
              <h2 className="font-serif-book text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {p.title}
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-2">
                {p.summary}
              </p>
            </button>

            {p.verbatim && (
              <div
                onClick={() => onNavigate(`/prompts/${p.slug}`)}
                className="px-3.5 py-2.5 rounded-lg bg-[var(--code-bg)] border border-[var(--border)]/80 font-mono-code text-xs text-[var(--code-ink)] line-clamp-2 cursor-pointer hover:border-[var(--border-strong)] transition-colors"
              >
                {p.verbatim}
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[var(--subtle)]">
            没有符合筛选条件的提示词。
          </div>
        )}
      </div>
    </div>
  )
}

export function PromptDetailPage({
  slug,
  onNavigate,
}: {
  slug: string
  onNavigate: (to: string) => void
}) {
  const idx = prompts.findIndex((p) => p.slug === slug)
  const p = prompts[idx]

  if (!p) {
    return (
      <div className="max-w-[740px] mx-auto px-5 py-16 text-center space-y-4">
        <p className="text-[var(--muted)]">未找到该条提示词。</p>
        <button
          type="button"
          onClick={() => onNavigate('/prompts')}
          className="text-sm text-[var(--accent)] hover:underline cursor-pointer"
        >
          返回提示词全集
        </button>
      </div>
    )
  }

  const prev = idx > 0 ? prompts[idx - 1] : null
  const next = idx < prompts.length - 1 ? prompts[idx + 1] : null

  return (
    <article className="max-w-[740px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <div className="space-y-4 pb-6 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => onNavigate('/prompts')}
          className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回第二卷 · 提示词全集</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code text-[var(--subtle)]">
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
            {p.category}
          </span>
          <span>{p.date}</span>
          {p.likes && <span>♥ {p.likes}</span>}
          {p.views && <span>👁 {p.views}</span>}
          {p.sourceUrl && (
            <a
              href={p.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline ml-auto"
            >
              <span>X 原帖核验</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <h1 className="font-serif-book text-3xl sm:text-[34px] font-bold text-[var(--ink)] leading-snug">
          {p.title}
        </h1>
        {p.titleEn && <p className="font-mono-code text-sm text-[var(--subtle)]">{p.titleEn}</p>}
        <p className="prose-book text-[var(--ink-2)]">{p.summary}</p>
      </div>

      {/* Verbatim Prompt Box */}
      {p.verbatim && (
        <section className="rounded-2xl bg-[var(--code-bg)] border border-[var(--border)] overflow-hidden">
          <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)] font-semibold">
              {p.promptBoxLabel || 'VERBATIM PROMPT · 原版提示词'}
            </span>
            <CopyButton text={p.verbatim} label="复制原版提示词" />
          </div>
          <pre className="p-5 font-mono-code text-[13.5px] leading-relaxed text-[var(--code-ink)] whitespace-pre-wrap break-words">
            {p.verbatim}
          </pre>
        </section>
      )}

      {/* Use Case & Insight */}
      {(p.useCase || p.insight) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {p.useCase && (
            <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2">
              <h2 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] font-semibold">
                适用场景
              </h2>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">{p.useCase}</p>
            </div>
          )}
          {p.insight && (
            <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2">
              <h2 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] font-semibold">
                核心洞察
              </h2>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">{p.insight}</p>
            </div>
          )}
        </section>
      )}

      {/* Full Original Post */}
      {p.fullOriginal && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-book text-lg font-bold text-[var(--ink)]">完整英文原帖</h2>
            <CopyButton text={p.fullOriginal} label="复制全帖" />
          </div>
          <div className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] font-mono-code text-[13px] leading-relaxed text-[var(--muted)] whitespace-pre-wrap break-words">
            {p.fullOriginal}
          </div>
        </section>
      )}

      {/* Prev / Next */}
      <nav className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(`/prompts/${prev.slug}`)}
            className="text-left p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">← 上一条</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{prev.title}</div>
          </button>
        ) : (
          <div />
        )}
        {next && (
          <button
            type="button"
            onClick={() => onNavigate(`/prompts/${next.slug}`)}
            className="text-right p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">下一条 →</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{next.title}</div>
          </button>
        )}
      </nav>
    </article>
  )
}
