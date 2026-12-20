import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Check, Gamepad2, List, Video } from 'lucide-react'
import { CopyButton } from '../components/CopyButton'
import { useReadProgress } from '../lib/library'
import { xqcChapters, xqcPath, xqcTitle } from '../lib/xqc'

const parts = [...new Set(xqcChapters.map(ch => ch.part))]

export function XqcPage({ chapterSlug, onNavigate }: {
  chapterSlug?: string
  onNavigate: (to: string) => void
}) {
  const { recordRecent, isRead, markRead } = useReadProgress()
  const index = xqcChapters.findIndex(ch => ch.slug === chapterSlug)
  const chapter = xqcChapters[index]
  const go = (slug?: string) => onNavigate(xqcPath(slug))

  useEffect(() => {
    if (!chapter) return
    recordRecent({
      seriesSlug: 'xqc', seriesName: xqcTitle,
      chapterSlug: chapter.slug, chapterTitle: chapter.title,
    })
  }, [chapter, recordRecent])

  if (!chapter) {
    const unread = xqcChapters.filter(ch => !isRead('xqc', ch.slug))
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-10 py-9 sm:py-14">
        <header className="border-b border-[var(--border-strong)] pb-7">
          <div className="flex gap-2 items-center font-mono-code text-xs text-[var(--accent)]">
            <Gamepad2 className="w-5 h-5" /> ROBLOX / UNREAL ENGINE 5
          </div>
          <h1 className="font-serif-book text-3xl sm:text-5xl font-bold tracking-tight my-5">{xqcTitle}</h1>
          <p className="prose-book max-w-2xl">造车时，xQc 花了 28 秒推翻自己的图纸方案。做开箱动画时，他想起一件更糟的事，玩家可能根本不在场。翻开这十段直播记录，看他怎样边说、边玩、边改。</p>
          <div className="flex items-center flex-wrap gap-4 mt-6">
            <button onClick={() => go((unread[0] ?? xqcChapters[0]).slug)}
              className="flex items-center gap-2 bg-[var(--ink)] text-[var(--bg)] rounded-lg px-4 py-2.5 text-sm hover:bg-[var(--accent)] cursor-pointer">
              {unread.length === xqcChapters.length ? '从第一篇读起' : unread.length ? '继续阅读' : '重新阅读'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs text-[var(--muted)]">已读 {xqcChapters.length - unread.length} / {xqcChapters.length} 篇</span>
          </div>
        </header>
        {parts.map((part, i) => (
          <section key={part} className="mt-9">
            <h2 className="font-serif-book font-bold text-xl mb-2">
              <span className="font-mono-code text-sm font-normal text-[var(--accent)] mr-3">卷{['一','二','三'][i]}</span>{part}
            </h2>
            {xqcChapters.filter(ch => ch.part === part).map(ch => (
              <button key={ch.slug} onClick={() => go(ch.slug)}
                className="flex w-full gap-3 text-left py-4 items-start border-b border-[var(--border)] cursor-pointer group">
                <span className="font-mono-code text-sm text-[var(--accent)] mt-0.5">{ch.number}</span>
                <span className="flex-1">
                  <span className="font-semibold group-hover:text-[var(--accent)]">{ch.title}</span>
                  <span className="block text-sm leading-relaxed text-[var(--muted)] mt-1">{ch.summary}</span>
                </span>
                {isRead('xqc', ch.slug)
                  ? <Check className="mt-1 w-4 h-4 text-[var(--accent)]" aria-label="已读" />
                  : <ArrowRight className="mt-1 w-4 h-4 text-[var(--subtle)] group-hover:text-[var(--accent)]" />}
              </button>
            ))}
          </section>
        ))}
        <p className="mt-7 text-sm leading-relaxed text-[var(--muted)]">编者说明　根据 xQc Gaming 的四部长剪辑、自动字幕与社区转写整理，选取关键画面核对。时间码按各片独立计算。正文为中文转述，提示词均为教学改写。</p>
      </div>
    )
  }

  const prev = xqcChapters[index - 1]
  const next = xqcChapters[index + 1]
  const read = isRead('xqc', chapter.slug)
  return (
    <article className="prose-book max-w-3xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
      <div className="flex justify-between items-center text-sm text-[var(--muted)] mb-8">
        <button onClick={() => go()} className="flex items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          <List className="w-4 h-4" />{xqcTitle}
        </button>
        <span className="font-mono-code">{chapter.number} / {xqcChapters.length}</span>
      </div>
      <div className="text-sm font-medium text-[var(--accent)] mb-2">{chapter.part}</div>
      <h1 className="font-serif-book text-2xl sm:text-4xl font-bold text-[var(--ink)] leading-snug">{chapter.title}</h1>
      <p className="mt-5">{chapter.lead}</p>
      <section className="my-7 border-y border-[var(--border)] py-5">
        <h2 className="text-xs font-medium text-[var(--muted)] flex gap-2 items-baseline">
          <Video className="shrink-0 w-4 h-4 self-start" />
          <span>剪辑时间码 · 中文转述<span className="block mt-1 font-mono-code leading-relaxed">{chapter.video}</span></span>
        </h2>
        <ol className="mt-5 space-y-5">
          {chapter.moments.map(([time, label, text]) => (
            <li key={time + label} className="sm:grid grid-cols-[5rem_1fr] gap-4">
              <div className="flex sm:flex-col gap-2 sm:gap-1 sm:pt-1 items-center sm:items-start mb-1">
                <span className="font-mono-code text-[13px] text-[var(--accent)]">{time}</span>
                <span className="text-xs text-[var(--muted)]">{label}</span>
              </div>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <h2 className="font-serif-book text-xl font-bold mb-2">{chapter.heading}</h2>
      <p>{chapter.note}</p>
      {chapter.prompt && (
        <section className="my-7 bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5">
          <div className="flex gap-2 justify-between items-center mb-3">
            <h2 className="text-sm text-[var(--accent)] font-medium">提示词 · 编者改写</h2>
            <CopyButton text={chapter.prompt} />
          </div>
          <p>{chapter.prompt}</p>
        </section>
      )}
      <button aria-pressed={read} onClick={() => markRead('xqc', chapter.slug, !read)}
        className="text-sm text-[var(--muted)] mt-2 hover:text-[var(--accent)] cursor-pointer">
        {read ? '✓ 已读 · 取消标记' : '标记为已读'}
      </button>
      <nav className="flex items-start justify-between gap-4 border-t border-[var(--border)] mt-5 pt-5 text-sm">
        <button onClick={() => go(prev?.slug)} className="flex text-left items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          <ArrowLeft className="w-4 h-4 shrink-0" />{prev?.title ?? '全书目录'}
        </button>
        <button onClick={() => { markRead('xqc', chapter.slug); go(next?.slug) }}
          className="flex text-right items-center gap-2 text-[var(--accent)] cursor-pointer">
          {next?.title ?? '读完全书 · 返回目录'}<ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </nav>
    </article>
  )
}
