import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import pstackData from '../data/pstack.json'
import type { PstackData } from '../types'
import { CopyButton } from '../components/CopyButton'

const pstack = pstackData as PstackData

type TabKey = 'install' | 'skills' | 'principles' | 'workflow'

const TABS: { key: TabKey; label: string; count?: string }[] = [
  { key: 'install', label: '安装与上手' },
  { key: 'skills', label: '核心技能', count: String(pstack.skills.length) },
  { key: 'principles', label: '工程原则', count: String(pstack.principles.length) },
  { key: 'workflow', label: '通宵契约与验证链路' },
]

export function PstackPage() {
  const [tab, setTab] = useState<TabKey>('skills')
  const [principleCat, setPrincipleCat] = useState('全部')

  const principleCategories = useMemo(() => {
    const s = new Set<string>()
    for (const p of pstack.principles) {
      if (p.category) s.add(p.category)
    }
    return ['全部', ...Array.from(s)]
  }, [])

  const filteredPrinciples = useMemo(() => {
    if (principleCat === '全部') return pstack.principles
    return pstack.principles.filter((p) => p.category === principleCat)
  }, [principleCat])

  return (
    <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
            VOLUME IV · PSTACK 工程体系（v0.15.51）
          </div>
          <a
            href="https://github.com/cursor/plugins/tree/main/pstack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono-code text-[var(--accent)] hover:underline"
          >
            <span>GitHub 官方仓库</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          pstack：把工程纪律封装成可调用技能
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          Lauren Tan 开源的 Cursor / Claude Code 技能套件，包含 14 个高频核心工作流技能、24 条一句话纠偏原则、通宵自主运行契约与 8 步验证交付链路。
        </p>

        {/* Clean Section Tabs */}
        <div className="flex flex-wrap gap-2 pt-3">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                tab === t.key
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>{t.label}</span>
              {t.count && (
                <span
                  className={`text-[11px] font-mono-code px-1.5 py-0.2 rounded ${
                    tab === t.key ? 'bg-white/15 text-[var(--bg)]' : 'bg-[var(--surface-2)] text-[var(--subtle)]'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {/* TAB 1: Install & Quick Start */}
      {tab === 'install' && (
        <div className="space-y-6">
          {pstack.installBlocks.map((block, idx) => (
            <section
              key={idx}
              className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4"
            >
              <h2 className="font-serif-book text-xl font-bold text-[var(--ink)]">{block.title}</h2>
              {block.paragraphs.length > 0 && (
                <ul className="space-y-2 text-sm text-[var(--ink-2)] leading-relaxed list-disc pl-5">
                  {block.paragraphs.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
              {block.codeBlocks.length > 0 && (
                <div className="space-y-2.5">
                  {block.codeBlocks.map((code, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[var(--code-bg)] border border-[var(--border)] p-3.5 flex items-start justify-between gap-3"
                    >
                      <pre className="font-mono-code text-xs sm:text-[13px] text-[var(--code-ink)] whitespace-pre-wrap break-all flex-1">
                        {code}
                      </pre>
                      <CopyButton text={code} />
                    </div>
                  ))}
                </div>
              )}
              {block.copyables.length > 0 && block.codeBlocks.length === 0 && (
                <div className="space-y-2.5">
                  {block.copyables.map((c, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[var(--code-bg)] border border-[var(--border)] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <code className="block font-mono-code text-xs sm:text-[13px] text-[var(--code-ink)] break-words">
                          {c.code}
                        </code>
                        {c.context && c.context !== c.code && (
                          <div className="text-xs text-[var(--muted)]">{c.context}</div>
                        )}
                      </div>
                      <CopyButton text={c.code} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: 14 Core Skills */}
      {tab === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pstack.skills.map((skill) => (
            <article
              key={skill.name}
              className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono-code text-base font-bold text-[var(--accent)]">
                    {skill.name}
                  </code>
                  {skill.filePath && (
                    <span className="text-[10px] font-mono-code text-[var(--subtle)] truncate max-w-[180px]">
                      {skill.filePath}
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-[var(--ink)] leading-snug">{skill.tagline}</p>
                {skill.description && (
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{skill.description}</p>
                )}
              </div>

              {skill.usage && (
                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <code className="font-mono-code text-[11px] text-[var(--subtle)] truncate">
                    {skill.usage}
                  </code>
                  <CopyButton text={skill.usage} label="复制" />
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* TAB 3: 24 Engineering Principles */}
      {tab === 'principles' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {principleCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPrincipleCat(cat)}
                className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                  principleCat === cat
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-medium'
                    : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrinciples.map((pr) => (
              <article
                key={pr.nameEn}
                className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono-code text-[var(--subtle)]">
                    {pr.category}
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-[var(--ink)]">{pr.nameEn}</h3>
                    <span className="text-xs font-medium text-[var(--accent)]">{pr.nameZh}</span>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{pr.description}</p>
                </div>

                {pr.prompt && (
                  <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                    <code className="font-mono-code text-[11px] text-[var(--subtle)] truncate">
                      {pr.prompt}
                    </code>
                    <CopyButton text={pr.prompt} label="复制" />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Overnight Contract, 8-Step Ladder & Pitfalls */}
      {tab === 'workflow' && (
        <div className="space-y-10">
          {/* Overnight Contract */}
          {pstack.overnightSections.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
                通宵自主运行契约（Overnight Contract）
              </h2>
              <div className="space-y-4">
                {pstack.overnightSections.map((sec, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3"
                  >
                    {sec.title && (
                      <h3 className="text-sm font-bold text-[var(--ink)]">{sec.title}</h3>
                    )}
                    {sec.desc && (
                      <p className="text-sm text-[var(--muted)] leading-relaxed whitespace-pre-line">
                        {sec.desc}
                      </p>
                    )}
                    {sec.items.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-[var(--ink-2)] list-disc pl-5">
                        {sec.items.map((it, j) => (
                          <li key={j}>{it}</li>
                        ))}
                      </ul>
                    )}
                    {sec.code && (
                      <div className="rounded-lg bg-[var(--code-bg)] border border-[var(--border)] p-3.5 space-y-2">
                        <div className="flex justify-end">
                          <CopyButton text={sec.code} label="复制模板" />
                        </div>
                        <pre className="font-mono-code text-xs text-[var(--code-ink)] whitespace-pre-wrap break-words">
                          {sec.code}
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 8-Step Verification Ladder */}
          {pstack.ladderSteps.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
                验证与交付链路（{pstack.ladderSteps.length} 步拆解）
              </h2>
              <ol className="space-y-3">
                {pstack.ladderSteps.map((step) => (
                  <li
                    key={step.step}
                    className="flex gap-4 p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
                  >
                    <span className="font-mono-code text-xs font-bold text-[var(--accent)] pt-0.5 shrink-0">
                      0{step.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[var(--ink)]">{step.title}</h3>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Pitfalls */}
          {pstack.pitfalls.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
                常见误区与避坑
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pstack.pitfalls.slice(0, 8).map((pf, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5"
                  >
                    {pf.title && (
                      <div className="text-sm font-semibold text-[var(--ink)]">{pf.title}</div>
                    )}
                    {pf.desc && (
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{pf.desc}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
