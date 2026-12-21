import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, List } from 'lucide-react'
import { CopyButton } from '../components/CopyButton'
import { useReadProgress } from '../lib/library'
import { xqcChapters, xqcMethods, xqcPath, xqcTimeline, xqcTitle } from '../lib/xqc'

type Chapter = (typeof xqcChapters)[number]
type Navigate = (slug?: string) => void

function Contents({ go, isRead }: {
  go: Navigate
  isRead: (series: string, chapter: string) => boolean
}) {
  const [section, setSection] = useState('12 句图鉴')
  const unread = xqcChapters.filter(ch => !isRead('xqc', ch.slug))
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-12">
      <header>
        <div className="flex justify-between items-center pb-3 border-b border-[var(--border-strong)] text-xs font-mono-code text-[var(--muted)]">
          <span><span className="text-[var(--accent)]">●</span> {xqcTitle}</span>
          <span>2026.12</span>
        </div>
        <h1 className="font-serif-book font-bold text-3xl sm:text-5xl tracking-tight my-6">
          xQc 的 <span className="text-[var(--accent)]">12</span> 句提示词
        </h1>
        <p className="prose-book max-w-2xl">让 AI 分头造车，催它交出能玩的版本，最后把总负责人也换掉。读懂 xQc 的游戏直播黑话，学会把一句催促改成 AI 能照做的指令。</p>
        <div className="flex items-center gap-4 my-6">
          <button onClick={() => go((unread[0] ?? xqcChapters[0]).slug)}
            className="flex items-center gap-2 bg-[var(--ink)] text-[var(--bg)] rounded-lg px-4 py-2.5 text-sm hover:bg-[var(--accent)] cursor-pointer">
            {unread.length === xqcChapters.length ? '从第一句开始' : unread.length ? '继续阅读' : '重新阅读'}
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs text-[var(--muted)]">已读 {xqcChapters.length - unread.length} / {xqcChapters.length}</span>
        </div>
      </header>
      <nav aria-label="全书导览" className="flex gap-5 sm:gap-8 border-b border-[var(--border-strong)]">
        {['12 句图鉴', '5 种用法', '人物与时间线'].map(tab => (
          <button key={tab} onClick={() => setSection(tab)} aria-pressed={section === tab}
            className={`py-3 text-sm font-semibold border-b-2 cursor-pointer ${section === tab
              ? 'text-[var(--accent)] border-current' : 'text-[var(--muted)] border-transparent hover:text-[var(--ink)]'}`}>{tab}</button>
        ))}
      </nav>
      {section === '12 句图鉴' && (
        <div className="grid sm:grid-cols-2 sm:gap-x-8">
          {xqcChapters.map(ch => (
            <button key={ch.slug} onClick={() => go(ch.slug)}
              className="text-left border-b border-[var(--border)] py-5 flex flex-col gap-1 group cursor-pointer">
              <span className="w-full flex items-center gap-3 text-xs font-mono-code text-[var(--muted)] mb-2">
                <span className="text-[var(--accent)]">{ch.number}</span>{ch.part}
                {isRead('xqc', ch.slug) ? <Check className="ml-auto w-4 h-4 text-[var(--accent)]" aria-label="已读" />
                  : <ArrowRight className="ml-auto w-4 h-4 group-hover:text-[var(--accent)]" />}
              </span>
              <span className="text-xl font-bold tracking-tight group-hover:text-[var(--accent)]">{ch.phrase}</span>
              <span className="font-serif-book font-bold">{ch.title}</span>
              <span className="mt-1 text-sm text-[var(--muted)] leading-relaxed">{ch.summary}</span>
            </button>
          ))}
        </div>
      )}
      {section === '5 种用法' && xqcMethods.map(method => (
        <section key={method.name} className="py-6 border-b border-[var(--border)]">
          <div className="text-sm text-[var(--accent)] mb-1">{method.name}</div>
          <h2 className="text-xl font-serif-book font-bold">{method.question}</h2>
          <p className="prose-book my-2">{method.tip}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {method.cards.map(ch => (
              <button key={ch.slug} onClick={() => go(ch.slug)}
                className="text-sm bg-[var(--surface)] rounded-lg border border-[var(--border)] px-3 py-2 hover:border-[var(--accent)] cursor-pointer">
                <span className="text-[var(--accent)] mr-2 font-mono-code text-xs">{ch.number}</span>{ch.phrase}
              </button>
            ))}
          </div>
        </section>
      ))}
      {section === '人物与时间线' && (
        <section className="prose-book">
          <h2 className="font-serif-book text-2xl font-bold mt-7 mb-3">从职业选手到游戏制作人</h2>
          <p>Félix Lengyel，网名 xQc，加拿大游戏主播。打《守望先锋》职业比赛时，他玩的是坦克位。后来做直播，他会把对局中几秒钟的得失说给观众听。轮到自己做游戏，他把同样的习惯带给了 Claude 和 Codex。</p>
          <p className="mt-3">看他做 Roblox 地图就明白了。他站在马路对面，先问自己能不能一眼看出哪栋楼值得搜。等他真的走到门口，下一句话就变成了「这屋檐怎么老撞头」。本书里许多提示词，都来自这种玩家刚碰到麻烦的瞬间。</p>
          <h2 className="font-serif-book text-xl font-bold my-5">2026 年 12 月 · 直播片段</h2>
          {xqcTimeline.map(([date,title,text]) => (
            <div key={date} className="flex gap-5 border-t border-[var(--border)] py-4">
              <span className="font-mono-code text-[var(--accent)] text-sm mt-1">{date}</span>
              <div><h3 className="font-semibold">{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </section>
      )}
      <p className="py-6 text-sm leading-relaxed text-[var(--muted)]">编者说明　题目沿用「AI 产品普洱」整理的十二句英文短语，其中包含社区对直播用语的归纳。现场依据直播片段与转写转述，时间按剪辑和整理记录编排。中文提示词为本书改写。</p>
    </div>
  )
}

function Prompt({ chapter }: { chapter: Chapter }) {
  const [example, setExample] = useState(false)
  const text = example ? chapter.example : chapter.prompt
  return (
    <section className="bg-[#1d1b18] rounded-lg border border-[var(--border)] text-[#f8f4ed] px-4 py-4 sm:px-6 sm:py-5 my-6">
      <div className="flex justify-between items-center gap-2 flex-wrap mb-4">
        <div className="flex gap-4 text-sm">
          {['项目提示词', '游戏示例'].map((tab,i) => (
            <button key={tab} aria-pressed={example === Boolean(i)} onClick={() => setExample(Boolean(i))}
              className={`cursor-pointer py-1 border-b ${example === Boolean(i) ? 'border-current text-[#ff9568]' : 'border-transparent text-[#d0c9c2]'}`}>{tab}</button>
          ))}
        </div>
        <CopyButton key={text} text={text} />
      </div>
      <p>{text}</p>
    </section>
  )
}

export function XqcPage({ chapterSlug, onNavigate }: {
  chapterSlug?: string
  onNavigate: (to: string) => void
}) {
  const { recordRecent, isRead, markRead } = useReadProgress()
  const index = xqcChapters.findIndex(ch => ch.slug === chapterSlug)
  const chapter = xqcChapters[index]
  const go: Navigate = slug => onNavigate(xqcPath(slug))

  useEffect(() => {
    if (!chapter) return
    recordRecent({ seriesSlug: 'xqc', seriesName: xqcTitle, chapterSlug: chapter.slug, chapterTitle: chapter.title })
  }, [chapter, recordRecent])

  if (!chapter) return <Contents go={go} isRead={isRead} />

  const prev = xqcChapters[index - 1]
  const next = xqcChapters[index + 1]
  const read = isRead('xqc', chapter.slug)
  return (
    <article className="prose-book max-w-4xl mx-auto px-5 sm:px-10 py-7 sm:py-10">
      <div className="flex justify-between items-center text-xs text-[var(--muted)] border-b border-[var(--border-strong)] pb-3">
        <button onClick={() => go()} className="flex items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          <List className="w-4 h-4" />{xqcTitle}
        </button>
        <span className="font-mono-code">PROMPT {chapter.number} / {xqcChapters.length}</span>
      </div>
      <header className="py-5 sm:py-7 border-b border-[var(--border-strong)]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-5xl sm:text-7xl tracking-tighter font-extralight text-[var(--accent)]">{chapter.number}</span>
          <span className="text-sm font-medium tracking-widest">{chapter.part}</span>
        </div>
        <h1 className="font-bold text-3xl sm:text-5xl text-[var(--ink)] tracking-tight leading-tight">{chapter.phrase}</h1>
        <p className="mt-2 text-xl sm:text-2xl font-serif-book font-bold">{chapter.title}</p>
        <p className="mt-1 text-[0.94em] text-[var(--muted)]">{chapter.summary}</p>
      </header>
      {[
        ['现场', chapter.scene],
        ['原理', chapter.why],
        ['注意', chapter.risk],
      ].map(([label, text]) => (
        <section key={label} className="grid gap-1 sm:grid-cols-[5rem_1fr] border-b border-[var(--border)] py-4">
          <h2 className="font-bold text-[var(--ink)]">{label}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Prompt key={chapter.slug} chapter={chapter} />
      <button aria-pressed={read} onClick={() => markRead('xqc', chapter.slug, !read)}
        className="text-sm text-[var(--muted)] hover:text-[var(--accent)] cursor-pointer">
        {read ? '✓ 已读 · 取消标记' : '标记为已读'}
      </button>
      <nav className="flex items-start justify-between gap-4 border-t border-[var(--border)] mt-4 pt-5 text-sm">
        <button onClick={() => go(prev?.slug)} className="flex text-left items-center gap-2 hover:text-[var(--accent)] cursor-pointer">
          <ArrowLeft className="w-4 h-4 shrink-0" />{prev?.phrase ?? '全书目录'}
        </button>
        <button onClick={() => { markRead('xqc', chapter.slug); go(next?.slug) }}
          className="flex text-right items-center gap-2 text-[var(--accent)] cursor-pointer">
          {next?.phrase ?? '读完全书 · 返回目录'}<ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </nav>
    </article>
  )
}
