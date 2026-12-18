import { useState } from 'react'
import { ArrowRight, ExternalLink, Stethoscope, FileText, Sparkles, Mic, Terminal, Layers } from 'lucide-react'
import homeData from '../data/home.json'
import promptsData from '../data/prompts.json'
import articlesData from '../data/articles.json'
import interviewsData from '../data/interviews.json'
import type { HomeData } from '../types'

const data = homeData as HomeData

const PYRAMID_WIDTHS = ['w-full', 'w-[90%]', 'w-[80%]', 'w-[70%]', 'w-[60%]']

const CHAPTERS = [
  {
    num: '卷一',
    title: 'X 原创长文精读',
    count: `${articlesData.length} 篇`,
    desc: '从 2026.01 deepcoding 到 2026.11 Grok Bot，完整提炼每篇长文的核心论点、干货拆解与原版提示词。',
    route: '/articles',
    icon: FileText,
  },
  {
    num: '卷二',
    title: '提示词与教学帖全集',
    count: `${promptsData.length} 条`,
    desc: '按点赞或时间排序、按主题筛选，每条附一键复制的英文原版提示词、适用场景与核心洞察。',
    route: '/prompts',
    icon: Sparkles,
  },
  {
    num: '卷三',
    title: '深度访谈与演讲精编',
    count: `${interviewsData.length} 场`,
    desc: 'YC、Latent Space、AI Engineer、Matt Pocock 与 X 出圈演讲，带精确秒数时间戳与中英原话摘录。',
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
    desc: '将《格鲁夫给经理人的第一课》的早餐工厂、管理杠杆与 TRM 成熟度模型映射到多 Agent 团队。',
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

export function HomePage({ onNavigate }: { onNavigate: (to: string) => void }) {
  const [activeLayer, setActiveLayer] = useState(0)
  const [activeLadder, setActiveLadder] = useState(0)

  const currentLayer = data.pyramid[activeLayer] || data.pyramid[0]
  const currentLadder = data.ladder[activeLadder] || data.ladder[0]

  return (
    <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-16">
      {/* Editorial Book Cover Hero */}
      <section className="space-y-6 pb-10 border-b border-[var(--border)]">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent)] tracking-wide">
          <span>AGENT ENGINEERING HANDBOOK</span>
          <span className="text-[var(--border-strong)]">·</span>
          <span>LAUREN TAN (@POTETO)</span>
        </div>

        <h1 className="font-serif-book text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] leading-[1.18]">
          Agent 工程与提示词全书
        </h1>

        <p className="prose-book max-w-2xl text-[var(--muted)]">
          这是一本围绕{' '}
          <a
            href="https://x.com/poteto"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)] transition-colors"
          >
            Lauren Tan (@poteto)
          </a>{' '}
          在 SpaceX SI / Grok Bot 与 Cursor 期间的一手实践整理而成的沉浸式工程手记。没有空洞概念，只收录经过单月数千个生产 PR 验证的心智模型、原版英文提示词、验证闭环与管理方法论。
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/clinic')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Stethoscope className="w-4 h-4" />
            <span>打开提示词诊所</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/articles')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] text-sm font-medium hover:border-[var(--ink)] transition-colors cursor-pointer"
          >
            <span>精读 8 篇 X 长文</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/prompts')}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>浏览 {promptsData.length} 条提示词 →</span>
          </button>
        </div>

        {/* Calm Typographic Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-4 border-t border-[var(--border)]/70">
          <div>
            <div className="font-mono-code text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
              2,500 → 3,000
            </div>
            <div className="text-xs font-medium text-[var(--ink-2)] mt-1">个人单月生产环境 PR 交付</div>
            <div className="text-xs text-[var(--subtle)] mt-0.5 leading-relaxed">
              9 月 X 演讲自述 2,500，11 月 AIE 演讲自述 3,000
            </div>
          </div>
          <div>
            <div className="font-mono-code text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
              11,000 <span className="text-sm font-normal text-[var(--accent)]">~0.5% revert</span>
            </div>
            <div className="text-xs font-medium text-[var(--ink-2)] mt-1">Grok Bot 团队单月交付 PR</div>
            <div className="text-xs text-[var(--subtle)] mt-0.5 leading-relaxed">
              新功能占比 &lt;20%，其余为修 bug、打磨与可靠性
            </div>
          </div>
          <div>
            <div className="font-mono-code text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
              ~70% <span className="text-sm font-normal text-[var(--subtle)]">Tokens</span>
            </div>
            <div className="text-xs font-medium text-[var(--ink-2)] mt-1">用于验证而非生成代码</div>
            <div className="text-xs text-[var(--subtle)] mt-0.5 leading-relaxed">
              AIE 演讲引用业界实测并与个人体感一致
            </div>
          </div>
        </div>
      </section>

      {/* Core Mental Model 01: Inverse Pyramid of Trust */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
            CORE MENTAL MODEL 01 · 信任反金字塔
          </div>
          <h2 className="font-serif-book text-2xl sm:text-[28px] font-bold text-[var(--ink)] leading-snug">
            把纠偏尽量往上推，非结构化文本只是最后手段
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
            代码库本身是 Agent 最大的输入。工程精力应当按「倒金字塔」比例投入到顶层的确定性结构中，越往下越依赖模型自觉或人工，越难规模化。点击任意层级阅读详解：
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Inverted Pyramid */}
          <div className="lg:col-span-6 flex flex-col items-center gap-2">
            {data.pyramid.map((layer, idx) => {
              const selected = idx === activeLayer
              return (
                <button
                  key={layer.level}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`${PYRAMID_WIDTHS[idx] || 'w-full'} text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] shadow-md'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium text-sm truncate">{layer.title}</span>
                    <span
                      className={`font-mono-code text-[11px] shrink-0 ${
                        selected ? 'text-[var(--bg)]/70' : 'text-[var(--subtle)]'
                      }`}
                    >
                      0{layer.level}
                    </span>
                  </div>
                  <div
                    className={`text-xs mt-0.5 truncate ${
                      selected ? 'text-[var(--bg)]/75' : 'text-[var(--muted)]'
                    }`}
                  >
                    {layer.subtitle}
                  </div>
                </button>
              )
            })}
            <div className="w-full pt-2 flex items-center justify-between text-[11px] font-mono-code text-[var(--subtle)]">
              <span>↑ 确定性最高 · 最应投入精力</span>
              <span>↓ 依赖自觉或人工</span>
            </div>
          </div>

          {/* Focused Reading Card for Selected Layer */}
          {currentLayer && (
            <div className="lg:col-span-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4 shadow-[var(--shadow-sm)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                  {currentLayer.layer}
                </span>
                {currentLayer.priority && (
                  <span className="text-[11px] font-mono-code px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                    {currentLayer.priority}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif-book text-xl font-bold text-[var(--ink)]">
                  {currentLayer.title}
                </h3>
                <div className="text-xs text-[var(--subtle)] mt-1">{currentLayer.subtitle}</div>
              </div>

              <p className="prose-book text-[15px]">{currentLayer.description}</p>

              {currentLayer.quote && (
                <blockquote className="pl-4 border-l-2 border-[var(--accent)] font-serif-book italic text-sm text-[var(--ink)]">
                  “{currentLayer.quote}”
                </blockquote>
              )}

              {currentLayer.sourceUrl && (
                <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs">
                  <span className="text-[var(--subtle)]">一手出处</span>
                  <a
                    href={currentLayer.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-code text-[var(--accent)] hover:underline"
                  >
                    <span>{currentLayer.sourceLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Core Mental Model 02: 5-Level Trust Ladder */}
      <section className="space-y-6 pt-8 border-t border-[var(--border)]">
        <div className="space-y-2">
          <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
            CORE MENTAL MODEL 02 · 信任阶梯
          </div>
          <h2 className="font-serif-book text-2xl sm:text-[28px] font-bold text-[var(--ink)] leading-snug">
            从 1 个 Agent 到单月数千 PR 的五级演进
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
            不要一上来就堆满插件和 AGENTS.md（原文：start with nothing）。信任必须逐级赢取，跳过验证闭环直接并行只会更快地制造垃圾。
          </p>
        </div>

        {/* Clean Step Selector */}
        <div className="flex flex-wrap gap-2">
          {data.ladder.map((step, idx) => {
            const active = idx === activeLadder
            return (
              <button
                key={step.level}
                type="button"
                onClick={() => setActiveLadder(idx)}
                className={`px-3.5 py-2 rounded-lg border text-xs font-mono-code transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] font-semibold'
                    : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span>{step.level}</span>
                <span className={active ? 'text-[var(--bg)]/75' : 'text-[var(--subtle)]'}>
                  {step.scale}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Step Detail */}
        {currentLadder && (
          <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                {currentLadder.level} · {currentLadder.scale}
              </span>
              <h3 className="font-serif-book text-xl font-bold text-[var(--ink)]">
                {currentLadder.title}
              </h3>
            </div>
            <p className="prose-book">{currentLadder.description}</p>
            {currentLadder.tools && (
              <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[var(--subtle)]">关键技能 / 抓手：</span>
                <code className="font-mono-code px-2.5 py-1 rounded-md bg-[var(--code-bg)] text-[var(--accent)]">
                  {currentLadder.tools}
                </code>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Book Table of Contents */}
      <section className="space-y-6 pt-8 border-t border-[var(--border)]">
        <div className="space-y-1">
          <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
            TABLE OF CONTENTS · 全书目录
          </div>
          <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
            按章节沉浸阅读
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const Icon = ch.icon
            return (
              <button
                key={ch.route}
                type="button"
                onClick={() => onNavigate(ch.route)}
                className="group text-left p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--ink)] transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent)]">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{ch.num}</span>
                    </span>
                    <span className="text-[11px] font-mono-code text-[var(--subtle)]">{ch.count}</span>
                  </div>
                  <h3 className="font-serif-book text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{ch.desc}</p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-[var(--subtle)] group-hover:text-[var(--ink)] transition-colors">
                  <span>进入阅读</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
