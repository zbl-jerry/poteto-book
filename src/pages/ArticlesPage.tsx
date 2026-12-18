import { ArrowLeft, ArrowRight, ExternalLink, Heart, Eye } from 'lucide-react'
import articlesData from '../data/articles.json'
import type { ArticleItem } from '../types'
import { CopyButton } from '../components/CopyButton'

const articles = articlesData as ArticleItem[]

export function ArticlesListPage({ onNavigate }: { onNavigate: (to: string) => void }) {
  return (
    <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          VOLUME I · X 原创长文精读（8 篇）
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          X 原创长文全集
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          从 2026 年 1 月的《deepcoding》到 11 月的《Automate Anything with Grok Bot》，完整记录 Lauren Tan 从个人使用 Cursor 到构建自动化 Bot 团队的思想演进。
        </p>
      </header>

      <div className="divide-y divide-[var(--border)]">
        {articles.map((art, idx) => (
          <article key={art.slug} className="py-6 first:pt-2 group">
            <button
              type="button"
              onClick={() => onNavigate(`/articles/${art.slug}`)}
              className="w-full text-left space-y-2.5 cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code text-[var(--subtle)]">
                <span className="text-[var(--accent)] font-semibold">
                  Ch. {String(articles.length - idx).padStart(2, '0')}
                </span>
                <span>{art.date}</span>
                {art.likes && (
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3 h-3" /> {art.likes}
                  </span>
                )}
                {art.views && (
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {art.views}
                  </span>
                )}
              </div>

              <div>
                <h2 className="font-serif-book text-xl sm:text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                  {art.title}
                </h2>
                {art.titleEn && (
                  <div className="text-xs font-mono-code text-[var(--subtle)] mt-1">
                    {art.titleEn}
                  </div>
                )}
              </div>

              <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                {art.thesis}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {art.concepts.slice(0, 4).map((c) => (
                    <span
                      key={c}
                      className="text-[11px] px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--muted)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                  <span>进入精读</span>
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

export function ArticleDetailPage({
  slug,
  onNavigate,
}: {
  slug: string
  onNavigate: (to: string) => void
}) {
  const idx = articles.findIndex((a) => a.slug === slug)
  const art = articles[idx]

  if (!art) {
    return (
      <div className="max-w-[740px] mx-auto px-5 py-16 text-center space-y-4">
        <p className="text-[var(--muted)]">未找到该篇文章。</p>
        <button
          type="button"
          onClick={() => onNavigate('/articles')}
          className="text-sm text-[var(--accent)] hover:underline cursor-pointer"
        >
          返回长文目录
        </button>
      </div>
    )
  }

  const prev = idx > 0 ? articles[idx - 1] : null
  const next = idx < articles.length - 1 ? articles[idx + 1] : null

  return (
    <article className="max-w-[740px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-10">
      {/* Back + Meta */}
      <div className="space-y-4 pb-6 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => onNavigate('/articles')}
          className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回第一卷 · X 原创长文</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code text-[var(--subtle)]">
          <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
            X Article
          </span>
          <span>{art.date}</span>
          {art.likes && <span>♥ {art.likes}</span>}
          {art.views && <span>👁 {art.views}</span>}
          {art.sourceUrl && (
            <a
              href={art.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline ml-auto"
            >
              <span>在 X 读原文</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <h1 className="font-serif-book text-3xl sm:text-[36px] font-bold text-[var(--ink)] leading-[1.22]">
          {art.title}
        </h1>
        {art.titleEn && (
          <p className="font-mono-code text-sm text-[var(--subtle)]">{art.titleEn}</p>
        )}
      </div>

      {/* Core Thesis Callout */}
      {art.thesis && (
        <section className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-2 shadow-[var(--shadow-sm)]">
          <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)] font-semibold">
            核心论点 · CORE THESIS
          </div>
          <p className="prose-book text-[var(--ink)]">{art.thesis}</p>
        </section>
      )}

      {/* Takeaways */}
      {art.takeaways.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">核心干货拆解</h2>
          <ol className="space-y-4">
            {art.takeaways.map((item, i) => (
              <li
                key={i}
                className="flex gap-4 p-4 sm:p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
              >
                <span className="font-mono-code text-xs font-bold text-[var(--accent)] pt-1 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="prose-book text-[15.5px] flex-1">{item}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Verbatim Prompts & Techniques */}
      {art.prompts.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">
            文中给出的提示词与技法
          </h2>
          <div className="space-y-4">
            {art.prompts.map((p, i) => (
              <div
                key={i}
                className="rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden"
              >
                <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface-2)]/40 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{p.title}</h3>
                  {p.prompt && <CopyButton text={p.prompt} label="复制提示词" />}
                </div>
                <div className="p-5 space-y-3">
                  {p.prompt && (
                    <pre className="p-4 rounded-lg bg-[var(--code-bg)] border border-[var(--border)] font-mono-code text-[13px] leading-relaxed text-[var(--code-ink)] whitespace-pre-wrap break-words">
                      {p.prompt}
                    </pre>
                  )}
                  {p.note && <p className="text-sm text-[var(--muted)] leading-relaxed">{p.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bilingual Quotes */}
      {art.quotes.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">原文金句</h2>
          <div className="space-y-4">
            {art.quotes.map((q, i) => (
              <blockquote
                key={i}
                className="pl-5 py-1 border-l-2 border-[var(--accent)] space-y-2"
              >
                <p className="font-serif-book italic text-base text-[var(--ink)] leading-relaxed">
                  “{q.en}”
                </p>
                {q.zh && <p className="text-sm text-[var(--muted)] leading-relaxed">{q.zh}</p>}
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Concepts */}
      {art.concepts.length > 0 && (
        <section className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono-code text-[var(--subtle)] mr-1">涉及概念：</span>
          {art.concepts.map((c) => (
            <span
              key={c}
              className="text-xs px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)]"
            >
              {c}
            </span>
          ))}
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(`/articles/${prev.slug}`)}
            className="text-left p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">← 上一篇</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{prev.title}</div>
          </button>
        ) : (
          <div />
        )}
        {next && (
          <button
            type="button"
            onClick={() => onNavigate(`/articles/${next.slug}`)}
            className="text-right p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-mono-code text-[var(--subtle)] mb-1">下一篇 →</div>
            <div className="text-sm font-semibold text-[var(--ink)] line-clamp-1">{next.title}</div>
          </button>
        )}
      </nav>
    </article>
  )
}
