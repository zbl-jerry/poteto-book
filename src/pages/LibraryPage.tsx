import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  FileText,
  Filter,
  List,
  ListTree,
  Pin,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import {
  estimateMinutes,
  formatWordCount,
  getCategoryDisplayName,
  useChapter,
  useLibraryIndex,
  useReadProgress,
  type LibrarySeries,
} from '../lib/library'
import { MarkdownRenderer, extractToc } from '../components/MarkdownRenderer'
import type { ThemeMode } from '../components/BookLayout'

function getSeriesProgress(series: LibrarySeries, readSet: Set<string>) {
  if (!series.chapters.length) return { done: 0, total: 0, pct: 0 }
  let done = 0
  for (const ch of series.chapters) {
    if (readSet.has(`${series.slug}/${ch.slug}`)) done++
  }
  return {
    done,
    total: series.chapters.length,
    pct: Math.round((done / series.chapters.length) * 100),
  }
}

export function LibraryIndexPage({
  initialCategory,
  onNavigate,
}: {
  initialCategory?: string
  onNavigate: (to: string) => void
}) {
  const { data, loading, error } = useLibraryIndex()
  const { readSet } = useReadProgress()
  const [activeCat, setActiveCat] = useState<string>(initialCategory || 'all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (initialCategory) setActiveCat(initialCategory)
  }, [initialCategory])

  const filteredCategories = useMemo(() => {
    if (!data) return []
    const q = query.trim().toLowerCase()
    return data.categories
      .filter((c) => activeCat === 'all' || c.slug === activeCat)
      .map((cat) => {
        const series = cat.series
          .map((s) => {
            if (!q) return { ...s, matchedChapters: [] as typeof s.chapters }
            const seriesHit =
              s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
            const matchedChapters = s.chapters.filter(
              (ch) =>
                ch.title.toLowerCase().includes(q) ||
                (ch.snippet || '').toLowerCase().includes(q)
            )
            if (seriesHit || matchedChapters.length > 0) {
              return { ...s, matchedChapters: matchedChapters.slice(0, 4) }
            }
            return null
          })
          .filter(Boolean) as Array<LibrarySeries & { matchedChapters: LibrarySeries['chapters'] }>
        return { ...cat, series }
      })
      .filter((cat) => cat.series.length > 0)
  }, [data, activeCat, query])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 text-center text-sm text-[var(--subtle)] font-mono-code">
        正在加载工程教程库索引…
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 text-center">
        <p className="text-sm text-[var(--accent)] mb-3">加载教程库索引失败：{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs cursor-pointer"
        >
          重试
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      {/* Header */}
      <header className="pb-8 border-b border-[var(--border)]">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent)] uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Engineering Tutorial Library</span>
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
          工程教程与源码拆解库
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--muted)] max-w-3xl leading-relaxed">
          完整收录来自国外大厂与一线技术大牛的{' '}
          <span className="font-mono-code font-semibold text-[var(--ink)]">{data.totalSeries}</span>{' '}
          个系统系列、共{' '}
          <span className="font-mono-code font-semibold text-[var(--ink)]">{data.totalChapters}</span>{' '}
          篇高价值教程：涵盖 Claude Code / Codex / DeepSeek / Pi / Zed 五大 Agent 内核源码拆解、Anthropic 工程师专栏、Rust / TypeScript / Encore 深度教材及 66 篇大厂技术博客译文。保留完整原文与架构图，按需秒开。
        </p>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeCat === 'all'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              全部 ({data.totalSeries})
            </button>
            {data.categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCat(cat.slug)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeCat === cat.slug
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: cat.dot }}
                />
                <span>{getCategoryDisplayName(cat.slug, cat.name)}</span>
                <span className="opacity-65 font-mono-code">({cat.series.length})</span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--subtle)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="筛选系列或章节标题…"
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--ink)] placeholder:text-[var(--subtle)] focus:outline-none focus:border-[var(--accent)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
                aria-label="清空"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Series Sections */}
      {filteredCategories.length === 0 ? (
        <div className="py-16 text-center text-sm text-[var(--subtle)]">
          没有找到与「{query}」匹配的系列或章节
        </div>
      ) : (
        <div className="mt-8 space-y-11">
          {filteredCategories.map((cat) => (
            <section key={cat.slug}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: cat.dot }}
                  />
                  <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">
                    {getCategoryDisplayName(cat.slug, cat.name)}
                  </h2>
                  <span className="text-xs font-mono-code text-[var(--subtle)]">
                    {cat.series.length} 系列 ·{' '}
                    {cat.series.reduce((sum, s) => sum + s.chapterCount, 0)} 篇
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.series.map((s) => {
                  const prog = getSeriesProgress(s, readSet)
                  return (
                    <div
                      key={s.slug}
                      className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 p-5 flex flex-col justify-between transition-all shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)]"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/library/${s.slug}`)}
                          className="text-left w-full cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-[15.5px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                              {s.name}
                            </h3>
                            <span className="shrink-0 text-[11px] font-mono-code px-2 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)]">
                              {s.chapterCount} 篇
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed line-clamp-3">
                            {s.description}
                          </p>
                        </button>

                        {s.matchedChapters.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-[var(--border)]/70 space-y-1">
                            <div className="text-[10px] font-mono-code uppercase tracking-wider text-[var(--accent)]">
                              匹配章节
                            </div>
                            {s.matchedChapters.map((ch) => (
                              <button
                                key={ch.slug}
                                type="button"
                                onClick={() => onNavigate(`/library/${s.slug}/${ch.slug}`)}
                                className="w-full text-left text-xs text-[var(--ink-2)] hover:text-[var(--accent)] truncate flex items-center gap-1.5 py-0.5 cursor-pointer"
                              >
                                <ChevronRight className="w-3 h-3 shrink-0 opacity-60" />
                                <span className="truncate">{ch.title}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border)]/70">
                        <div className="flex items-center justify-between text-[11px] font-mono-code text-[var(--subtle)] mb-2">
                          <span>{formatWordCount(s.totalWords)}</span>
                          <span>
                            {prog.done > 0 ? `已读 ${prog.done}/${prog.total}` : `约 ${estimateMinutes(s.totalWords)} 分钟`}
                          </span>
                        </div>
                        {prog.done > 0 && (
                          <div className="h-1 rounded-full bg-[var(--surface-2)] overflow-hidden mb-2.5">
                            <div
                              className="h-full bg-[var(--accent)] rounded-full transition-all"
                              style={{ width: `${prog.pct}%` }}
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/library/${s.slug}`)}
                            className="text-xs font-medium text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                          >
                            查看目录
                          </button>
                          {s.chapters[0] && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate(`/library/${s.slug}/${s.chapters[0].slug}`)
                              }
                              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer"
                            >
                              <span>开始阅读</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export function SeriesOverviewPage({
  seriesSlug,
  onNavigate,
}: {
  seriesSlug: string
  onNavigate: (to: string) => void
}) {
  const { data, loading, error } = useLibraryIndex()
  const { readSet } = useReadProgress()
  const [filterText, setFilterText] = useState('')

  const found = useMemo(() => {
    if (!data) return null
    for (const cat of data.categories) {
      const s = cat.series.find((x) => x.slug === seriesSlug)
      if (s) return { category: cat, series: s }
    }
    return null
  }, [data, seriesSlug])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 text-center text-sm text-[var(--subtle)] font-mono-code">
        正在加载系列目录…
      </div>
    )
  }

  if (error || !found) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 text-center">
        <p className="text-sm text-[var(--muted)] mb-4">未找到该教程系列（{seriesSlug}）</p>
        <button
          type="button"
          onClick={() => onNavigate('/library')}
          className="px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs cursor-pointer"
        >
          返回教程库
        </button>
      </div>
    )
  }

  const { category, series } = found
  const prog = getSeriesProgress(series, readSet)
  const nextUnread =
    series.chapters.find((ch) => !readSet.has(`${series.slug}/${ch.slug}`)) || series.chapters[0]

  const q = filterText.trim().toLowerCase()
  const visibleChapters = q
    ? series.chapters.filter(
        (ch) =>
          ch.title.toLowerCase().includes(q) ||
          ch.label.toLowerCase().includes(q) ||
          (ch.snippet || '').toLowerCase().includes(q)
      )
    : series.chapters

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-[var(--subtle)] font-mono-code mb-6 flex-wrap">
        <button
          type="button"
          onClick={() => onNavigate('/library')}
          className="hover:text-[var(--accent)] cursor-pointer"
        >
          教程库
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>{getCategoryDisplayName(category.slug, category.name)}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[var(--ink)]">{series.name}</span>
      </div>

      {/* Series Hero Card */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 shadow-[var(--shadow-sm)]">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--muted)] mb-3">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: category.dot }} />
          <span>{getCategoryDisplayName(category.slug, category.name)}</span>
          <span>·</span>
          <span>{series.chapterCount} 篇</span>
          <span>·</span>
          <span>{formatWordCount(series.totalWords)}</span>
        </div>

        <h1 className="font-serif-book text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-tight">
          {series.name}
        </h1>
        <p className="mt-3 text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed">
          {series.description}
        </p>

        {/* Progress & CTA */}
        <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 max-w-xs">
            <div className="flex items-center justify-between text-xs font-mono-code text-[var(--subtle)] mb-1.5">
              <span>阅读进度</span>
              <span>
                {prog.done} / {prog.total} ({prog.pct}%)
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] rounded-full transition-all"
                style={{ width: `${prog.pct}%` }}
              />
            </div>
          </div>

          {nextUnread && (
            <button
              type="button"
              onClick={() => onNavigate(`/library/${series.slug}/${nextUnread.slug}`)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] hover:bg-[var(--accent)] text-[var(--bg)] text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              <span>{prog.done > 0 ? '继续下一未读章' : '从头开始阅读'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Chapter List Filter */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="font-serif-book text-lg font-bold text-[var(--ink)] flex items-center gap-2">
          <List className="w-4 h-4 text-[var(--accent)]" />
          <span>完整章节目录 ({visibleChapters.length})</span>
        </h2>
        <div className="relative w-full sm:w-64">
          <Filter className="w-3.5 h-3.5 text-[var(--subtle)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="过滤本系列章节…"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--ink)] placeholder:text-[var(--subtle)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* Chapters */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
        {visibleChapters.map((ch, idx) => {
          const done = readSet.has(`${series.slug}/${ch.slug}`)
          return (
            <button
              key={ch.slug}
              type="button"
              onClick={() => onNavigate(`/library/${series.slug}/${ch.slug}`)}
              className="w-full text-left px-4 sm:px-5 py-4 hover:bg-[var(--surface-2)]/65 transition-colors flex items-start gap-3.5 cursor-pointer group"
            >
              <div className="mt-0.5 shrink-0">
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Circle className="w-4 h-4 text-[var(--border-strong)] group-hover:text-[var(--accent)]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--muted)]">
                    {ch.label || String(idx + 1).padStart(2, '0')}
                  </span>
                  {ch.pinned && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Pin className="w-2.5 h-2.5" />
                      置顶导读
                    </span>
                  )}
                  <span className="font-medium text-sm sm:text-[15px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {ch.title}
                  </span>
                </div>
                {ch.snippet && (
                  <p className="mt-1.5 text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
                    {ch.snippet}
                  </p>
                )}
              </div>

              <div className="hidden sm:flex flex-col items-end shrink-0 text-[11px] font-mono-code text-[var(--subtle)] gap-1">
                <span>{formatWordCount(ch.wordCount)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {estimateMinutes(ch.wordCount)}m
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ChapterReaderPage({
  seriesSlug,
  chapterSlug,
  theme,
  onNavigate,
}: {
  seriesSlug: string
  chapterSlug: string
  theme: ThemeMode
  onNavigate: (to: string) => void
}) {
  const { data: libIndex } = useLibraryIndex()
  const { data: chapter, loading, error } = useChapter(seriesSlug, chapterSlug)
  const { isRead, markRead, recordRecent, readSet } = useReadProgress()
  const [chapterListOpen, setChapterListOpen] = useState(true)
  const [mobilePanel, setMobilePanel] = useState<'none' | 'chapters' | 'toc'>('none')
  const [chapterQuery, setChapterQuery] = useState('')
  const [activeHeadingId, setActiveHeadingId] = useState<string>('')

  const series = useMemo(() => {
    if (!libIndex) return null
    for (const cat of libIndex.categories) {
      const s = cat.series.find((x) => x.slug === seriesSlug)
      if (s) return s
    }
    return null
  }, [libIndex, seriesSlug])

  const toc = useMemo(
    () => (chapter?.contentMd ? extractToc(chapter.contentMd) : []),
    [chapter?.contentMd]
  )

  // Record recent reading & auto-mark read after 8s of reading
  useEffect(() => {
    if (!chapter) return
    recordRecent({
      seriesSlug: chapter.seriesSlug,
      seriesName: chapter.seriesName,
      chapterSlug: chapter.slug,
      chapterTitle: chapter.title,
    })
    const timer = setTimeout(() => {
      markRead(chapter.seriesSlug, chapter.slug, true)
    }, 8000)
    return () => clearTimeout(timer)
  }, [chapter, markRead, recordRecent])

  // Keyboard Alt+Left / Alt+Right chapter navigation
  useEffect(() => {
    if (!chapter) return
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return
      if (e.key === 'ArrowLeft' && chapter.prev) {
        e.preventDefault()
        onNavigate(`/library/${seriesSlug}/${chapter.prev.slug}`)
      } else if (e.key === 'ArrowRight' && chapter.next) {
        e.preventDefault()
        onNavigate(`/library/${seriesSlug}/${chapter.next.slug}`)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chapter, seriesSlug, onNavigate])

  // Active TOC heading tracking on scroll
  useEffect(() => {
    if (!toc.length) {
      setActiveHeadingId('')
      return
    }
    const onScroll = () => {
      let current = toc[0].id
      for (const h of toc) {
        const el = document.getElementById(h.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= 120) current = h.id
        else break
      }
      setActiveHeadingId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [toc])

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveHeadingId(id)
      setMobilePanel('none')
    }
  }

  const filteredChapters = useMemo(() => {
    if (!series) return []
    const q = chapterQuery.trim().toLowerCase()
    if (!q) return series.chapters
    return series.chapters.filter(
      (ch) => ch.title.toLowerCase().includes(q) || ch.label.toLowerCase().includes(q)
    )
  }, [series, chapterQuery])

  const read = chapter ? isRead(chapter.seriesSlug, chapter.slug) : false

  const ChapterListPanel = series && (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => {
            setMobilePanel('none')
            onNavigate(`/library/${series.slug}`)
          }}
          className="text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors text-left line-clamp-2 cursor-pointer"
        >
          {series.name}
        </button>
        <div className="mt-2 relative">
          <Search className="w-3.5 h-3.5 text-[var(--subtle)] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            value={chapterQuery}
            onChange={(e) => setChapterQuery(e.target.value)}
            placeholder={`筛选 ${series.chapterCount} 篇章节…`}
            className="w-full pl-7 pr-2.5 py-1.5 rounded-lg bg-[var(--surface-2)]/70 border border-[var(--border)] text-[11.5px] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {filteredChapters.map((ch) => {
          const active = ch.slug === chapterSlug
          const done = readSet.has(`${series.slug}/${ch.slug}`)
          return (
            <button
              key={ch.slug}
              type="button"
              onClick={() => {
                setMobilePanel('none')
                onNavigate(`/library/${series.slug}/${ch.slug}`)
              }}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                active
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                  : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <span className="font-mono-code text-[10px] text-[var(--subtle)] inline-block min-w-[18px]">
                    {ch.label || '·'}
                  </span>
                )}
              </span>
              <span className="line-clamp-2 leading-snug">{ch.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className="flex w-full min-h-[calc(100vh-3.25rem)]">
      {/* Desktop Inner Series Chapter Rail */}
      {series && (
        <aside
          className={`hidden md:block shrink-0 border-r border-[var(--border)] bg-[var(--surface)]/45 transition-all duration-200 ${
            chapterListOpen ? 'w-[248px]' : 'w-0 overflow-hidden border-r-0'
          }`}
        >
          <div className="sticky top-13 h-[calc(100vh-3.25rem)] w-[248px]">{ChapterListPanel}</div>
        </aside>
      )}

      {/* Main Article Column */}
      <div className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-6 sm:py-9">
        <div className="max-w-3xl mx-auto">
          {/* Top Utility Bar */}
          <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[var(--border)]/80 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs font-mono-code text-[var(--subtle)] min-w-0 flex-wrap">
              {series && (
                <button
                  type="button"
                  onClick={() => setChapterListOpen((v) => !v)}
                  className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer mr-1"
                  title={chapterListOpen ? '收起本系列章节' : '展开本系列章节'}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>{chapterListOpen ? '收起章节' : '章节'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/library')}
                className="hover:text-[var(--accent)] cursor-pointer"
              >
                教程库
              </button>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <button
                type="button"
                onClick={() => onNavigate(`/library/${seriesSlug}`)}
                className="hover:text-[var(--accent)] cursor-pointer truncate max-w-[180px] sm:max-w-[260px]"
              >
                {chapter?.seriesName || series?.name || seriesSlug}
              </button>
            </div>

            {/* Mobile Drawer Buttons */}
            <div className="flex items-center gap-1.5 md:hidden">
              {series && (
                <button
                  type="button"
                  onClick={() => setMobilePanel('chapters')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--ink-2)] cursor-pointer"
                >
                  <List className="w-3.5 h-3.5" />
                  <span>章节</span>
                </button>
              )}
              {toc.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMobilePanel('toc')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--ink-2)] cursor-pointer"
                >
                  <ListTree className="w-3.5 h-3.5" />
                  <span>大纲</span>
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center text-sm text-[var(--subtle)] font-mono-code">
              正在加载文章正文…
            </div>
          ) : error || !chapter ? (
            <div className="py-20 text-center">
              <p className="text-sm text-[var(--accent)] mb-4">加载章节失败：{error}</p>
              <button
                type="button"
                onClick={() => onNavigate(`/library/${seriesSlug}`)}
                className="px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs cursor-pointer"
              >
                返回系列目录
              </button>
            </div>
          ) : (
            <article>
              {/* Chapter Header */}
              <header className="mb-8">
                <div className="flex items-center gap-2 flex-wrap text-xs font-mono-code text-[var(--subtle)] mb-3">
                  <span className="px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                    {chapter.label || 'GUIDE'}
                  </span>
                  <span>{getCategoryDisplayName(chapter.categorySlug, chapter.categoryName)}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {formatWordCount(chapter.wordCount)}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    约 {estimateMinutes(chapter.wordCount)} 分钟
                  </span>
                </div>

                <h1 className="font-serif-book text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-snug tracking-tight">
                  {chapter.title}
                </h1>

                <div className="mt-4 flex items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => markRead(chapter.seriesSlug, chapter.slug, !read)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      read
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-400'
                        : 'bg-[var(--surface)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{read ? '已标记为已读' : '标记为已读'}</span>
                  </button>

                  {chapter.sourceUrl && (
                    <a
                      href={chapter.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span>英文原文链接</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </header>

              {/* Markdown Body */}
              <MarkdownRenderer
                content={chapter.contentMd}
                theme={theme}
                onNavigate={onNavigate}
              />

              {/* Prev / Next Navigation Footer */}
              <nav className="mt-12 pt-6 border-t border-[var(--border)] grid sm:grid-cols-2 gap-3">
                {chapter.prev ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/library/${seriesSlug}/${chapter.prev!.slug}`)}
                    className="text-left p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-1 text-[11px] font-mono-code text-[var(--subtle)] mb-1">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>上一章 (Alt + ←)</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] line-clamp-2">
                      {chapter.prev.title}
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {chapter.next ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/library/${seriesSlug}/${chapter.next!.slug}`)}
                    className="text-right p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-end gap-1 text-[11px] font-mono-code text-[var(--subtle)] mb-1">
                      <span>下一章 (Alt + →)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] line-clamp-2">
                      {chapter.next.title}
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/library/${seriesSlug}`)}
                    className="text-right p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-end gap-1 text-[11px] font-mono-code text-[var(--accent)] mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>本系列已读完</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                      返回《{chapter.seriesName}》目录
                    </div>
                  </button>
                )}
              </nav>
            </article>
          )}
        </div>
      </div>

      {/* Desktop Right Sticky TOC */}
      {toc.length > 0 && (
        <aside className="hidden xl:block w-[236px] shrink-0 border-l border-[var(--border)]/70">
          <div className="sticky top-13 max-h-[calc(100vh-3.25rem)] overflow-y-auto px-4 py-6">
            <div className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[var(--subtle)] mb-3">
              <ListTree className="w-3.5 h-3.5" />
              <span>本文大纲</span>
            </div>
            <ul className="space-y-1 border-l border-[var(--border)]">
              {toc.map((h) => {
                const active = activeHeadingId === h.id
                return (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() => scrollToHeading(h.id)}
                      className={`w-full text-left text-xs leading-snug py-1 transition-colors cursor-pointer border-l-2 -ml-[1px] ${
                        h.level === 3 ? 'pl-5' : 'pl-3'
                      } ${
                        active
                          ? 'border-[var(--accent)] text-[var(--accent)] font-medium'
                          : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="line-clamp-2">{h.text}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
      )}

      {/* Mobile Chapters / TOC Bottom Sheet */}
      {mobilePanel !== 'none' && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-black/45 backdrop-blur-[1px] flex justify-end"
          onClick={() => setMobilePanel('none')}
        >
          <div
            className="w-[300px] max-w-[85vw] h-full bg-[var(--surface)] border-l border-[var(--border)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <span className="text-xs font-mono-code font-semibold text-[var(--ink)]">
                {mobilePanel === 'chapters' ? '本系列章节' : '本文大纲'}
              </span>
              <button
                type="button"
                onClick={() => setMobilePanel('none')}
                className="p-1 rounded-md text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {mobilePanel === 'chapters' ? (
                ChapterListPanel
              ) : (
                <ul className="p-3 space-y-1">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`w-full text-left py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                          h.level === 3 ? 'pl-5 pr-2' : 'px-2'
                        } ${
                          activeHeadingId === h.id
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                            : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
