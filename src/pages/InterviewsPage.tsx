import { ArrowLeft, ArrowRight, ExternalLink, Clock, PlayCircle } from 'lucide-react'
import interviewsData from '../data/interviews.json'
import type { InterviewItem } from '../types'

const interviews = interviewsData as InterviewItem[]

export function InterviewsListPage({ onNavigate }: { onNavigate: (to: string) => void }) {
  return (
    <div className="max-w-[840px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          VOLUME III · 深度访谈与演讲精编（{interviews.length} 场）
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          访谈、播客与大会演讲
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          覆盖 Latent Space、Y Combinator、AI Engineer、Matt Pocock 直播问答与 X 原生演讲。每场均提炼带精确时间戳的核心洞见、硬数字口径与中英原话摘录。
        </p>
      </header>

      <div className="divide-y divide-[var(--border)]">
        {interviews.map((iv) => (
          <article key={iv.slug} className="py-6 first:pt-2 group">
            <button
              type="button"
              onClick={() => onNavigate(`/interviews/${iv.slug}`)}
              className="w-full text-left space-y-2.5 cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-code text-[var(--subtle)]">
                <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                  {iv.format}
                </span>
                <span className="font-semibold text-[var(--ink-2)]">{iv.channel}</span>
                <span>{iv.date}</span>
                {iv.duration && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {iv.duration}
                  </span>
                )}
              </div>

              <div>
                <h2 className="font-serif-book text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                  {iv.title}
                </h2>
                {iv.titleEn && (
                  <div className="text-xs font-mono-code text-[var(--subtle)] mt-0.5">
                    {iv.titleEn}
                  </div>
                )}
              </div>

              <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                {iv.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <span className="font-mono-code text-[var(--subtle)]">
                  {iv.insights.length > 0 ? `${iv.insights.length} 条时间戳洞见` : '核心摘要'}
                  {iv.metrics.length > 0 ? ` · ${iv.metrics.length} 项硬数字` : ''}
                  {iv.quotes.length > 0 ? ` · ${iv.quotes.length} 条原话` : ''}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[var(--accent)]">
                  <span>阅读精编</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}

export function InterviewDetailPage({
  slug,
  onNavigate,
}: {
  slug: string
  onNavigate: (to: string) => void
}) {
  const idx = interviews.findIndex((i) => i.slug === slug)
  const iv = interviews[idx]

  if (!iv) {
    return (
      <div className="max-w-[760px] mx-auto px-5 py-16 text-center space-y-4">
        <p className="text-[var(--muted)]">未找到该场访谈。</p>
        <button
          type="button"
          onClick={() => onNavigate('/interviews')}
          className="text-sm text-[var(--accent)] hover:underline cursor-pointer"
        >
          返回访谈列表
        </button>
      </div>
    )
  }

  const prev = idx > 0 ? interviews[idx - 1] : null
  const next = idx < interviews.length - 1 ? interviews[idx + 1] : null

  return (
    <article className="max-w-[760px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-10">
      {/* Header */}
      <div className="space-y-4 pb-6 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => onNavigate('/interviews')}
          className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回第三卷 · 访谈与演讲</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-code text-[var(--subtle)]">
          <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
            {iv.format}
          </span>
          <span className="text-[var(--ink-2)] font-semibold">{iv.channel}</span>
          <span>{iv.date}</span>
          {iv.duration && <span>{iv.duration}</span>}
          {iv.sourceUrl && (
            <a
              href={iv.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline ml-auto"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>观看原视频</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <h1 className="font-serif-book text-3xl sm:text-[34px] font-bold text-[var(--ink)] leading-snug">
          {iv.title}
        </h1>
        {iv.titleEn && <p className="font-mono-code text-sm text-[var(--subtle)]">{iv.titleEn}</p>}
        {iv.speakers && <p className="text-xs text-[var(--muted)]">{iv.speakers}</p>}
      </div>

      {/* One-line Summary */}
      {iv.summary && (
        <section className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-2 shadow-[var(--shadow-sm)]">
          <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)] font-semibold">
            一句话总结
          </div>
          <p className="prose-book text-[var(--ink)]">{iv.summary}</p>
        </section>
      )}

      {/* Hard Numbers */}
      {iv.metrics.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">本场引用的硬数字</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {iv.metrics.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[var(--accent-soft)]/50 border border-[var(--border)] space-y-1"
              >
                <div className="text-[11px] font-mono-code text-[var(--subtle)]">{m.label}</div>
                <div className="font-mono-code text-xl font-bold text-[var(--ink)]">{m.value}</div>
                {m.note && <div className="text-xs text-[var(--muted)] leading-snug">{m.note}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Timestamped Insights */}
      {iv.insights.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">
            核心洞见（带时间戳）
          </h2>
          <div className="space-y-3">
            {iv.insights.map((ins, i) => (
              <div
                key={i}
                className="p-4 sm:p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    {ins.heading || `要点 ${String(i + 1).padStart(2, '0')}`}
                  </h3>
                  {ins.timestamp &&
                    (ins.url ? (
                      <a
                        href={ins.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-code text-xs text-[var(--accent)] hover:underline shrink-0"
                      >
                        {ins.timestamp} ↗
                      </a>
                    ) : (
                      <span className="font-mono-code text-xs text-[var(--subtle)] shrink-0">
                        {ins.timestamp}
                      </span>
                    ))}
                </div>
                <p className="prose-book text-[15px]">{ins.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Verbatim Quotes */}
      {iv.quotes.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">
            原话摘录（中英对照）
          </h2>
          <div className="space-y-5">
            {iv.quotes.map((q, i) => (
              <blockquote
                key={i}
                className="pl-5 py-1 border-l-2 border-[var(--accent)] space-y-1.5"
              >
                <p className="font-serif-book italic text-base text-[var(--ink)] leading-relaxed">
                  “{q.en}”
                </p>
                {q.zh && <p className="text-sm text-[var(--muted)] leading-relaxed">{q.zh}</p>}
                {q.url && q.timestamp && (
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[var(--accent)] hover:underline"
                  >
                    <span>跳转原视频 {q.timestamp}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Topics */}
      {iv.topics.length > 0 && (
        <section className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
          {iv.topics.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)]"
            >
              {t}
            </span>
          ))}
        </section>
      )}

      {/* Prev / Next */}
      <nav className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(`/interviews/${prev.slug}`)}
            className="text-left p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">← 上一场</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{prev.title}</div>
          </button>
        ) : (
          <div />
        )}
        {next && (
          <button
            type="button"
            onClick={() => onNavigate(`/interviews/${next.slug}`)}
            className="text-right p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">下一场 →</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{next.title}</div>
          </button>
        )}
      </nav>
    </article>
  )
}
