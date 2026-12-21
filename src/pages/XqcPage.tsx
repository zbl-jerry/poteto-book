import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Check, List } from 'lucide-react'
import { CopyButton } from '../components/CopyButton'
import { useReadProgress } from '../lib/library'
import { xqcChapters, xqcMethods, xqcPath, xqcProfile, xqcTimeline, xqcTitle } from '../lib/xqc'

type Chapter = (typeof xqcChapters)[number]
type Navigate = (slug?: string) => void

const pages = [
  { slug: '', title: '封面', label: 'PROMPT FIELD NOTES · 2026.12' },
  { slug: 'profile', title: '人物档案', label: 'PROFILE · 人物档案' },
  { slug: 'timeline', title: '时间线', label: 'THE WEEK · 时间线' },
  ...xqcChapters.map(ch => ({ slug: ch.slug, title: ch.phrase, label: `PROMPT ${ch.number} / 12` })),
  { slug: 'summary', title: '总结', label: 'SUMMARY · 收藏这一张' },
]

function Cover({ go, isRead }: { go: Navigate; isRead: (series: string, chapter: string) => boolean }) {
  const unread = xqcChapters.filter(ch => !isRead('xqc', ch.slug))
  const resume = unread.length > 0 && unread.length < xqcChapters.length
  return (
    <>
      <header className="pt-10 sm:pt-16">
        <p className="font-mono-code text-xs sm:text-sm text-[var(--accent)]">&gt; swarm it hard. mega cook. make no mistakes. ▮</p>
        <h1 className="font-serif-book text-4xl sm:text-6xl font-bold leading-tight tracking-tight mt-5 mb-4">
          不写一行代码，<br />只吼 <span className="text-[var(--accent)]">12</span> 句话。
        </h1>
        <p>顶流主播 xQc 直播用 AI 做游戏，<br />他最常吼的 12 句提示词，逐条拆解。</p>
        <p className="mt-1 text-sm text-[var(--muted)]">每一句 = 现场还原 · 原理 · 可直接抄的写法</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 mt-8 border-t border-[var(--ink)]">
          {[['53','个 AI 代理同时开工'],['23','个子代理只为造一辆车'],['81,540','直播峰值同时在线'],['0','行代码出自他手']].map(([value,info]) => (
            <div key={value} className="py-3 border-b border-[var(--border-strong)]">
              <div className="text-3xl sm:text-4xl font-extralight tracking-tight">{value}</div>
              <div className="mt-1 text-xs text-[var(--muted)]">{info}</div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">原图数据来自 Decrypt · Teachsy · Dexerto</p>
      </header>
      <nav aria-label="全书导览" className="my-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        <button onClick={() => go(resume ? unread[0].slug : xqcChapters[0].slug)}
          className="flex items-center gap-2 bg-[var(--ink)] text-[var(--bg)] rounded-md px-4 py-2 cursor-pointer hover:bg-[var(--accent)]">
          {resume ? '继续阅读' : '从第一句开始'} <ArrowRight className="w-4 h-4" />
        </button>
        {[pages[1], pages[2], pages[pages.length - 1]].map(page => (
          <button key={page.slug} onClick={() => go(page.slug)} className="hover:text-[var(--accent)] cursor-pointer">{page.title}</button>
        ))}
        <span className="text-xs text-[var(--muted)]">已读 {xqcChapters.length - unread.length} / 12</span>
      </nav>
      <div className="grid sm:grid-cols-2 sm:gap-x-8">
        {xqcChapters.map(ch => (
          <button key={ch.slug} onClick={() => go(ch.slug)}
            className="flex items-baseline gap-3 text-left py-4 border-t border-[var(--border)] group cursor-pointer">
            <span className="font-mono-code text-xs text-[var(--accent)]">{ch.number}</span>
            <span className="flex-1">
              <span className="block font-bold leading-snug group-hover:text-[var(--accent)]">{ch.phrase}</span>
              <span className="text-sm text-[var(--muted)]">{ch.title}</span>
            </span>
            {isRead('xqc', ch.slug) && <Check className="w-4 h-4 text-[var(--accent)]" aria-label="已读" />}
          </button>
        ))}
      </div>
    </>
  )
}

function Profile() {
  return (
    <>
      <header className="py-9 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-7xl sm:text-8xl font-bold tracking-tighter">xQc</h1>
        <div>
          <p className="font-serif-book text-2xl italic">Félix Lengyel</p>
          <p className="font-mono-code text-xs text-[var(--muted)]">b. 1995 · Laval, Quebec</p>
        </div>
      </header>
      <div className="mb-6 flex flex-wrap gap-2 text-xs font-semibold">
        {['前职业选手', '顶流主播', '新晋“提示词工程师”'].map(tag => (
          <span key={tag} className="border border-[var(--ink)] px-2 py-1 last:bg-[var(--ink)] last:text-[var(--bg)]">{tag}</span>
        ))}
      </div>
      {xqcProfile.map(([date,text]) => (
        <div key={date} className="grid sm:grid-cols-[7rem_1fr] gap-1 py-4 border-t border-[var(--border-strong)]">
          <span className="font-mono-code text-sm font-medium">{date}</span>
          <p>{text}</p>
        </div>
      ))}
      <p className="pt-8 border-t border-[var(--border-strong)] font-serif-book text-xl font-bold">
        一个没写过代码的人，当着几万人的面，<br />指挥几十个 AI 做游戏。
      </p>
    </>
  )
}

function Timeline() {
  return (
    <>
      <header className="py-8">
        <span className="font-mono-code text-xs text-[var(--accent)]">2026.12.08 – 12.15</span>
        <h1 className="my-3 text-3xl sm:text-5xl font-serif-book font-bold">那一周，发生了什么</h1>
        <p>从 Claude Code 起步，后来把 Codex 的 Astra 提拔成总负责人。</p>
        <p>主线作品：Roblox 撤离射击游戏 Rot Run——搜刮物资，活着撤出去。</p>
      </header>
      {xqcTimeline.map(([date,title,text]) => (
        <section key={date} className="grid grid-cols-[4rem_1fr] sm:grid-cols-[7rem_1fr] gap-2 py-4 border-t border-[var(--border-strong)]">
          <span className="font-mono-code">{date}<small className="block text-xs text-[var(--muted)]">DAY {Number(date.slice(3)) - 7}</small></span>
          <div><h2 className="font-bold">{title}</h2><p>{text}</p></div>
        </section>
      ))}
    </>
  )
}

function Summary({ go }: { go: Navigate }) {
  return (
    <>
      <header className="py-7">
        <p className="text-6xl sm:text-7xl font-extralight text-[var(--accent)]">12 → 5</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-serif-book font-bold">吼，不是秘诀。</h1>
        <p className="text-[var(--muted)] mt-2">12 句口头禅去掉情绪，剩下的是 AI 编程最朴素的五条工作法</p>
      </header>
      {xqcMethods.map((method,i) => (
        <section key={method.name} className="grid sm:grid-cols-[9rem_1fr] gap-2 py-4 border-t border-[var(--border-strong)]">
          <h2 className="font-bold">{method.name}<span className="ml-3 sm:block sm:ml-0 text-[11px] font-mono-code text-[var(--muted)]">0{i+1} · {method.en}</span></h2>
          <div>
            <p>{method.tip}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {method.cards.map(ch => (
                <button key={ch.slug} onClick={() => go(ch.slug)}
                  className="text-xs font-mono-code bg-[var(--surface-2)] rounded-sm border border-[var(--border)] px-2 py-1 hover:border-[var(--accent)] cursor-pointer">{ch.phrase.split(',')[0].replace(/\.$/, '')}</button>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="mt-5 bg-[#141311] text-[#faf8f5] p-5 rounded-sm">
        <h2 className="flex justify-between items-center text-sm mb-3">
          <span><span className="text-[#ff8654] mr-2">▪</span>一句话</span>
          <span className="font-mono-code text-xs tracking-widest text-[#b4b2ac]">ONE LINE</span>
        </h2>
        <p><span aria-hidden="true" className="text-[#ff8654] mr-2">&gt;</span>AI 能写完所有代码，但它不知道什么好玩。决定这件事的，还是人。</p>
      </section>
    </>
  )
}

function Card({ chapter }: { chapter: Chapter }) {
  return (
    <>
      <header className="py-6 border-b border-[var(--ink)]">
        <div className="flex items-end justify-between mb-5">
          <span className="text-6xl sm:text-8xl tracking-tighter font-extralight text-[var(--accent)]">{chapter.number}</span>
          <span className="text-right text-sm font-bold tracking-widest">{chapter.part}
            <span className="block font-mono-code text-[10px] font-normal text-[var(--muted)]">{chapter.en}</span>
          </span>
        </div>
        <h1 className="font-bold text-4xl sm:text-6xl text-[var(--ink)] tracking-tight leading-[1.05] [text-wrap:balance]">{chapter.phrase}</h1>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mt-3">
          <h2 className="text-2xl sm:text-3xl font-serif-book font-bold">{chapter.title}</h2>
          <p className="text-[0.9em] text-[var(--muted)]">{chapter.summary}</p>
        </div>
      </header>
      {[
        ['现场', 'ON STREAM', chapter.scene],
        ['原理', 'WHY IT WORKS', chapter.why],
        ['注意', 'WATCH OUT', chapter.risk],
      ].map(([label, en, text]) => (
        <section key={label} className="grid gap-1 sm:grid-cols-[8rem_1fr] border-b border-[var(--border)] py-4">
          <h2 className={`font-bold ${label === '注意' ? 'text-[var(--accent)]' : ''}`}>{label}
            <span className="ml-3 sm:block sm:ml-0 text-[10px] tracking-widest font-mono-code font-normal text-[var(--muted)]">{en}</span>
          </h2>
          <p>{text}</p>
        </section>
      ))}
      <section className="bg-[#141311] rounded-sm border border-[var(--border)] text-[#f8f4ed] px-4 py-4 sm:px-6 sm:py-5 mt-6">
        <div className="flex justify-between items-center gap-2 mb-3">
          <h2 className="text-sm font-medium"><span className="text-[#ff8654] mr-2">▪</span>抄作业</h2>
          <CopyButton key={chapter.slug} text={chapter.prompt} />
        </div>
        <p><span aria-hidden="true" className="text-[#ff8654] font-mono-code mr-2">&gt;</span>{chapter.prompt}</p>
      </section>
    </>
  )
}

export function XqcPage({ chapterSlug, onNavigate }: {
  chapterSlug?: string
  onNavigate: (to: string) => void
}) {
  const { recordRecent, isRead, markRead } = useReadProgress()
  const position = Math.max(0, pages.findIndex(page => page.slug === chapterSlug))
  const page = pages[position]
  const chapter = xqcChapters.find(ch => ch.slug === page.slug)
  const go: Navigate = slug => onNavigate(xqcPath(slug))

  useEffect(() => {
    if (!chapter) return
    recordRecent({ seriesSlug: 'xqc', seriesName: xqcTitle, chapterSlug: chapter.slug, chapterTitle: chapter.title })
  }, [chapter, recordRecent])

  const prev = pages[position - 1]
  const next = pages[position + 1] ?? pages[0]
  const read = chapter && isRead('xqc', chapter.slug)
  return (
    <article className="prose-book max-w-4xl mx-auto px-5 sm:px-10 py-7 sm:py-10">
      <div className="flex justify-between items-center gap-2 text-xs text-[var(--muted)] border-b border-[var(--border-strong)] pb-3">
        <button onClick={() => go()} className="flex items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          {position ? <List className="w-4 h-4" /> : <span className="text-[var(--accent)]">●</span>}xQc 提示词图鉴 <span className="hidden sm:inline">详细版</span>
        </button>
        <span className="font-mono-code text-right">{page.label}</span>
      </div>
      {!position && <Cover go={go} isRead={isRead} />}
      {page.slug === 'profile' && <Profile />}
      {page.slug === 'timeline' && <Timeline />}
      {chapter && <Card chapter={chapter} />}
      {page.slug === 'summary' && <Summary go={go} />}
      <footer className="mt-6 text-xs text-[var(--muted)] border-t border-[var(--border-strong)] pt-4 flex justify-between items-center gap-3">
        <span>原图作者 · AI 产品普洱</span>
        {chapter && <button aria-pressed={read} onClick={() => markRead('xqc', chapter.slug, !read)}
          className="hover:text-[var(--accent)] cursor-pointer">{read ? '✓ 已读 · 取消标记' : '标记为已读'}</button>}
        <span className="font-mono-code shrink-0">{String(position + 1).padStart(2, '0')} / {pages.length}</span>
      </footer>
      <nav aria-label="翻页" className="flex items-start justify-between gap-4 mt-6 text-sm">
        {prev && <button onClick={() => go(prev.slug)} className="flex text-left items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          <ArrowLeft className="w-4 h-4 shrink-0" />{prev.title}
        </button>}
        <button onClick={() => { if (chapter) markRead('xqc', chapter.slug); go(next.slug) }}
          className="ml-auto flex text-right items-center gap-2 text-[var(--accent)] cursor-pointer">
          {next.title}<ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </nav>
    </article>
  )
}
