import { useState } from 'react'
import groveData from '../data/grove.json'
import type { GroveData } from '../types'
import { CopyButton } from '../components/CopyButton'

const grove = groveData as GroveData

export function GrovePage() {
  const [activeTab, setActiveTab] = useState<'pillars' | 'chapters'>('pillars')

  return (
    <div className="max-w-[840px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          VOLUME V · HIGH OUTPUT MANAGEMENT × AGENTS
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)] leading-snug">
          《格鲁夫给经理人的第一课》× Agent 管理拆解
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          Lauren Tan 多次推荐安迪·格鲁夫（Andy Grove）的经典管理著作作为管理多 Agent 团队的必读书：从英特尔的「早餐工厂」到限制步骤、最低价值阶段拦截、先行指标配对、管理杠杆与任务相关成熟度（TRM）。
        </p>

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('pillars')}
            className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition-colors ${
              activeTab === 'pillars'
                ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
            }`}
          >
            8 大核心支柱（精读）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chapters')}
            className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition-colors ${
              activeTab === 'chapters'
                ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
            }`}
          >
            全书 4 部分章节映射
          </button>
        </div>
      </header>

      {activeTab === 'pillars' ? (
        <div className="space-y-6">
          {grove.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono-code text-xs font-bold text-[var(--accent)] shrink-0">
                  PILLAR 0{pillar.index}
                </span>
                <h2 className="font-serif-book text-xl font-bold text-[var(--ink)] leading-snug">
                  {pillar.title}
                </h2>
              </div>

              <div className="space-y-3">
                {pillar.paragraphs.map((p, i) => (
                  <p key={i} className="prose-book text-[15px]">
                    {p}
                  </p>
                ))}
              </div>

              {pillar.bullets.length > 0 && (
                <ul className="space-y-2 text-sm text-[var(--ink-2)] list-disc pl-5 pt-1">
                  {pillar.bullets.map((b, i) => (
                    <li key={i} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {pillar.quote && (
                <blockquote className="pl-4 border-l-2 border-[var(--accent)] font-serif-book italic text-sm text-[var(--ink)]">
                  {pillar.quote}
                </blockquote>
              )}

              {pillar.prompt && (
                <div className="rounded-xl bg-[var(--code-bg)] border border-[var(--border)] p-3.5 flex items-start justify-between gap-3">
                  <pre className="font-mono-code text-xs text-[var(--code-ink)] whitespace-pre-wrap break-words flex-1">
                    {pillar.prompt}
                  </pre>
                  <CopyButton text={pillar.prompt} />
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {grove.parts.map((part, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">
                {part.partTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {part.chapters.map((ch, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-bold text-[var(--accent)]">
                        {ch.chNum}
                      </span>
                      {ch.tag && (
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                          {ch.tag}
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-sm text-[var(--ink)]">{ch.titleZh}</div>
                    {ch.titleEn && (
                      <div className="text-[11px] font-mono-code text-[var(--subtle)]">
                        {ch.titleEn}
                      </div>
                    )}
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{ch.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
