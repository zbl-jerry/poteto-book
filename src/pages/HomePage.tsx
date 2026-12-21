import { useState } from 'react'
import {
  ArrowRight,
  Stethoscope,
  FileText,
  Sparkles,
  Mic,
  Terminal,
  Layers,
  Search,
  BookOpen,
  Gamepad2,
  Cpu,
  Code2,
  Rocket,
  Clock,
  Library,
} from 'lucide-react'
import homeData from '../data/home.json'
import promptsData from '../data/prompts.json'
import articlesData from '../data/articles.json'
import interviewsData from '../data/interviews.json'
import {
  formatWordCount,
  getCategoryDisplayName,
  useLibraryIndex,
  useReadProgress,
} from '../lib/library'
import { xqcTitle, xqcAdvanced, xqcChapters, xqcDescription, xqcPath } from '../lib/xqc'
import type { HomeData } from '../types'

const data = homeData as HomeData

const PYRAMID_WIDTHS = ['w-full', 'w-[90%]', 'w-[80%]', 'w-[70%]', 'w-[60%]']

const LEARNING_TRACKS = [
  {
    tag: 'Track 01 · 日常提效',
    title: 'AI 编程上手与提示词实战',
    desc: '先用提示词诊所排查常见问题，再学习 Agent 基础知识与生产提示词。',
    icon: Sparkles,
    links: [
      { label: '提示词诊所 (8 处方)', to: '/clinic' },
      { label: 'Agent 基础知识', to: '/library/agent-basics' },
      { label: `提示词全集 (${promptsData.length} 条)`, to: '/prompts' },
    ],
  },
  {
    tag: 'Track 02 · 团队工程化',
    title: 'Claude Code & Harness 工程化',
    desc: '系统掌握 CLAUDE.md、Skills、Hooks、子智能体、MCP 与 pstack 过夜自主开发工作流。',
    icon: Rocket,
    links: [
      { label: 'Harness 工程之道全书', to: '/library/claude-code-harness-in-action' },
      { label: 'Thariq / Addy 官方专栏', to: '/library/thariq-column' },
      { label: 'pstack 工程体系', to: '/pstack' },
    ],
  },
  {
    tag: 'Track 03 · 源码内核',
    title: '五大 Agent Harness 源码拆解',
    desc: '深入剖析 Claude Code、Codex、DeepSeek、Pi、Zed 的上下文预算、状态机、权限防线与沙箱设计。',
    icon: Cpu,
    links: [
      { label: 'Claude Code 逆向拆解', to: '/library/claude-code-harness' },
      { label: 'Codex Harness (15 篇)', to: '/library/codex-harness' },
      { label: 'Zed Agent / Pi 内核', to: '/library/zed-agent' },
    ],
  },
  {
    tag: 'Track 04 · 底层与前沿',
    title: '硬核代码工程与大厂技术博客',
    desc: '夯实 Rust、TypeScript、Encore 声明式后端硬实力，同步 Anthropic / OpenAI / DeepMind 一手译文。',
    icon: Code2,
    links: [
      { label: '大厂技术博客档案 (66 篇)', to: '/library/big-tech-blog-archive' },
      { label: 'Rust / TS 深度教材', to: '/library/rust-deep-dive' },
      { label: 'AI Native 软件工程', to: '/library/ai-native-engineering' },
    ],
  },
]

const POTETO_CHAPTERS = [
  {
    num: '卷一',
    title: 'X 原创长文精读',
    count: `${articlesData.length} 篇`,
    desc: '从 deepcoding 到 Grok Bot，完整提炼每篇长文的核心论点、干货拆解与原版提示词。',
    route: '/articles',
    icon: FileText,
  },
  {
    num: '卷二',
    title: '提示词与教学帖全集',
    count: `${promptsData.length} 条`,
    desc: '按点赞或时间排序、按主题筛选，每条附一键复制的英文原版提示词与核心洞察。',
    route: '/prompts',
    icon: Sparkles,
  },
  {
    num: '卷三',
    title: '深度访谈与演讲精编',
    count: `${interviewsData.length} 场`,
    desc: 'YC、Latent Space、AI Engineer 与 X 出圈演讲，带精确时间戳与中英原话摘录。',
    route: '/interviews',
    icon: Mic,
  },
  {
    num: '卷四',
    title: 'pstack 工程体系',
    count: '14 技能 · 24 原则',
    desc: 'Cursor / Claude Code 安装上手、核心工作流技能、24 条工程原则与通宵自主运行契约。',
    route: '/pstack',
    icon: Terminal,
  },
  {
    num: '卷五',
    title: '格鲁夫管理课 × Agent',
    count: '8 大支柱',
    desc: '将《格鲁夫给经理人的第一课》的管理杠杆与 TRM 成熟度模型映射到多 Agent 团队。',
    route: '/grove',
    icon: Layers,
  },
  {
    num: '诊所',
    title: '交互式提示词诊所',
    count: '8 大处方',
    desc: '需求模糊、AI 敷衍、假成功、重复犯错？按症状直接抄 Lauren 的原版英文提示词。',
    route: '/clinic',
    icon: Stethoscope,
  },
]

export function HomePage({
  onNavigate,
  onOpenSearch,
}: {
  onNavigate: (to: string) => void
  onOpenSearch?: () => void
}) {
  const { data: libIndex } = useLibraryIndex()
  const { recent, readSet } = useReadProgress()
  const recentItems = recent.map((item) => {
    if (item.seriesSlug !== 'xqc') {
      return { ...item, route: `/library/${item.seriesSlug}/${item.chapterSlug}` }
    }
    const route = xqcPath(item.chapterSlug)
    const chapter = xqcAdvanced.find(ch => ch.slug === item.chapterSlug) ?? xqcChapters.find(ch => xqcPath(ch.slug) === route)
    return { ...item, route, seriesName: xqcTitle, chapterTitle: chapter?.title || '全书目录' }
  }).filter((item, i, list) => list.findIndex((entry) => entry.route === item.route) === i)
  const [activeCatTab, setActiveCatTab] = useState<string>('all')
  const [activeLayer, setActiveLayer] = useState(0)
  const [activeLadder, setActiveLadder] = useState(0)

  const currentLayer = data.pyramid[activeLayer] || data.pyramid[0]
  const currentLadder = data.ladder[activeLadder] || data.ladder[0]

  const allSeries = libIndex
    ? libIndex.categories.flatMap((cat) =>
        cat.series.map((s) => ({
          ...s,
          catSlug: cat.slug,
          catName: getCategoryDisplayName(cat.slug, cat.name),
          catDot: cat.dot,
        }))
      )
    : []

  const visibleSeries =
    activeCatTab === 'all' ? allSeries : allSeries.filter((s) => s.catSlug === activeCatTab)

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-14">
      {/* Hero Banner */}
      <section className="space-y-6 pb-10 border-b border-[var(--border)]">
        <div>
          <div className="text-xs font-mono-code text-[var(--accent)] tracking-wide mb-2">POTETO-BOOK</div>
          <h1 className="font-serif-book text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] leading-tight">
            AI 编程书架
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              title: '土豆书 · Lauren Tan',
              description: `从 ${articlesData.length} 篇长文、${promptsData.length} 条提示词和现场访谈，读懂土豆姐如何用 Agent 做工程。`,
              icon: BookOpen,
              action: () => document.getElementById('poteto-book')?.scrollIntoView({ behavior: 'smooth' }),
            },
            {
              title: xqcTitle,
              description: xqcDescription,
              icon: Gamepad2,
              action: () => onNavigate(xqcPath()),
            },
          ].map(({ title, description, icon: Icon, action }) => (
            <button
              key={title}
              type="button"
              onClick={action}
              className="group text-left rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow-sm)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Icon className="w-5 h-5 shrink-0" />
                <span className="font-serif-book text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">{title}</span>
                <ArrowRight className="ml-auto w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{description}</p>
            </button>
          ))}
        </div>

        {/* Hero Action & Search Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex-1 min-w-[240px] max-w-md flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--accent)] text-sm text-[var(--muted)] transition-colors cursor-pointer shadow-[var(--shadow-sm)]"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span className="truncate">搜土豆书、xQc、源码与教程…</span>
              </span>
              <kbd className="font-mono-code text-[11px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border)] text-[var(--subtle)] shrink-0">
                ⌘K
              </kbd>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('/library')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--bg)] text-sm font-medium hover:bg-[var(--accent)] transition-colors cursor-pointer"
          >
            <Library className="w-4 h-4" />
            <span>浏览全部教程库</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/clinic')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] text-sm font-medium hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-[var(--accent)]" />
            <span>提示词诊所</span>
          </button>
        </div>

        {/* Continue Reading Bar (if user has history) */}
        {recentItems.length > 0 && (
          <div className="pt-2">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)] mb-2.5">
                <Clock className="w-3.5 h-3.5" />
                <span>继续阅读</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {recentItems.slice(0, 3).map((item) => (
                  <button
                    key={`${item.seriesSlug}/${item.chapterSlug}`}
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-left p-2.5 rounded-lg bg-[var(--surface-2)]/65 hover:bg-[var(--accent-soft)] transition-colors cursor-pointer group"
                  >
                    <div className="text-[11px] font-mono-code text-[var(--subtle)] truncate">
                      {item.seriesName}
                    </div>
                    <div className="text-xs font-medium text-[var(--ink)] group-hover:text-[var(--accent)] truncate mt-0.5">
                      {item.chapterTitle}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Recommended Learning Tracks for Engineers */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] mb-1">
              LEARNING TRACKS
            </div>
            <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
              按研发目标选择学习路线
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARNING_TRACKS.map((track) => {
            const Icon = track.icon
            return (
              <div
                key={track.tag}
                className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col justify-between shadow-[var(--shadow-sm)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono-code text-[var(--accent)]">
                      {track.tag}
                    </span>
                    <Icon className="w-4 h-4 text-[var(--subtle)]" />
                  </div>
                  <h3 className="font-semibold text-[15px] text-[var(--ink)] leading-snug">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">{track.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border)]/70 space-y-1.5">
                  {track.links.map((lk) => (
                    <button
                      key={lk.to}
                      type="button"
                      onClick={() => onNavigate(lk.to)}
                      className="w-full flex items-center justify-between gap-2 text-xs text-[var(--ink-2)] hover:text-[var(--accent)] py-1 transition-colors cursor-pointer group"
                    >
                      <span className="truncate">{lk.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Engineering Tutorial Library Matrix */}
      {libIndex && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] mb-1">
                ENGINEERING LIBRARY · {libIndex.totalSeries} SERIES · {libIndex.totalChapters} CHAPTERS
              </div>
              <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
                系统教程、大牛专栏与源码拆解
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/library')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] cursor-pointer self-start sm:self-auto"
            >
              <span>进入教程库完整视图</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCatTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeCatTab === 'all'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              全部 ({allSeries.length})
            </button>
            {libIndex.categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCatTab(cat.slug)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeCatTab === cat.slug
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: cat.dot }}
                />
                <span>{getCategoryDisplayName(cat.slug, cat.name)}</span>
              </button>
            ))}
          </div>

          {/* Series Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleSeries.map((s) => {
              const done = s.chapters.filter((ch) => readSet.has(`${s.slug}/${ch.slug}`)).length
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => onNavigate(`/library/${s.slug}`)}
                  className="text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 p-5 flex flex-col justify-between transition-all shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code text-[var(--subtle)]">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: s.catDot }}
                        />
                        {s.catName}
                      </span>
                      <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)]">
                        {s.chapterCount} 篇
                      </span>
                    </div>
                    <h3 className="font-semibold text-[15px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[var(--border)]/70 flex items-center justify-between text-[11px] font-mono-code text-[var(--subtle)]">
                    <span>{formatWordCount(s.totalWords)}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      {done > 0 ? `已读 ${done}/${s.chapterCount}` : '进入阅读'}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* Poteto Book (@poteto) Core Chapters */}
      <section id="poteto-book" className="scroll-mt-16 space-y-5 pt-4 border-t border-[var(--border)]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] mb-1">
              POTETO-BOOK · LAUREN TAN (@POTETO)
            </div>
            <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
              土豆书 · Lauren Tan 一手工程手记
            </h2>
          </div>
          <BookOpen className="w-5 h-5 text-[var(--subtle)] hidden sm:block" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POTETO_CHAPTERS.map((ch) => {
            const Icon = ch.icon
            return (
              <button
                key={ch.route}
                type="button"
                onClick={() => onNavigate(ch.route)}
                className="text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 p-5 flex flex-col justify-between transition-all shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[var(--accent)]">
                      <Icon className="w-3.5 h-3.5" />
                      {ch.num}
                    </span>
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--muted)]">
                      {ch.count}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[15px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {ch.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{ch.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                  <span>打开阅读</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Interactive Mental Models from Poteto Book */}
      <section className="grid lg:grid-cols-2 gap-6 pt-4 border-t border-[var(--border)]">
        {/* Inverse Pyramid */}
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-5">
          <div>
            <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)]">
              MENTAL MODEL 01
            </div>
            <h3 className="font-serif-book text-xl font-bold text-[var(--ink)] mt-1">
              Agent 质量倒金字塔
            </h3>
            <p className="text-xs text-[var(--muted)] mt-1">
              越往上杠杆越高：先定目标与规格，最后才是修提示词。点击各层查看要点。
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            {data.pyramid.map((layer, idx) => {
              const active = idx === activeLayer
              return (
                <button
                  key={layer.title}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`${PYRAMID_WIDTHS[idx] || 'w-full'} px-4 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] shadow-sm'
                      : 'bg-[var(--surface-2)]/70 text-[var(--ink-2)] border-[var(--border)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  <span className="text-xs sm:text-[13px] font-semibold truncate">
                    L{idx + 1} · {layer.title}
                  </span>
                  <span
                    className={`text-[10px] font-mono-code shrink-0 ${
                      active ? 'text-[var(--bg)]/80' : 'text-[var(--subtle)]'
                    }`}
                  >
                    {layer.priority}
                  </span>
                </button>
              )
            })}
          </div>

          {currentLayer && (
            <div className="rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)] p-4 text-xs text-[var(--ink-2)] leading-relaxed space-y-1.5">
              <div className="font-semibold text-[var(--ink)]">{currentLayer.title}</div>
              <p>{currentLayer.description}</p>
              {currentLayer.quote && (
                <p className="italic text-[var(--muted)] pt-1 border-t border-[var(--border)]/70">
                  “{currentLayer.quote}”
                </p>
              )}
            </div>
          )}
        </div>

        {/* Trust Ladder */}
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-5">
          <div>
            <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent)]">
              MENTAL MODEL 02
            </div>
            <h3 className="font-serif-book text-xl font-bold text-[var(--ink)] mt-1">
              Agent 信任阶梯（L0 → L4）
            </h3>
            <p className="text-xs text-[var(--muted)] mt-1">
              从逐行审代码到通宵自主交付 PR，每升一级都要先建好对应的确定性护栏。
            </p>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {data.ladder.map((step, idx) => {
              const active = idx === activeLadder
              return (
                <button
                  key={step.level}
                  type="button"
                  onClick={() => setActiveLadder(idx)}
                  className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-semibold'
                      : 'bg-[var(--surface-2)]/70 text-[var(--ink-2)] border-[var(--border)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  <div className="text-xs font-mono-code">{step.level}</div>
                  <div className="text-[10px] truncate mt-0.5 opacity-90">{step.title}</div>
                </button>
              )
            })}
          </div>

          {currentLadder && (
            <div className="rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)] p-4 space-y-2 text-xs text-[var(--ink-2)] leading-relaxed">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--ink)]">
                  {currentLadder.level} · {currentLadder.title}
                </span>
                <span className="font-mono-code text-[11px] text-[var(--accent)]">
                  {currentLadder.scale}
                </span>
              </div>
              <p>{currentLadder.description}</p>
              {currentLadder.tools && (
                <div className="pt-2 border-t border-[var(--border)] text-[11px] text-[var(--muted)]">
                  <strong className="text-[var(--ink)]">典型工具与手段：</strong>
                  {currentLadder.tools}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
