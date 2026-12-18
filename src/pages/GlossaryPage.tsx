import { useMemo, useState } from 'react'
import glossaryData from '../data/glossary.json'
import type { GlossaryItem } from '../types'
import { CopyButton } from '../components/CopyButton'

const terms = glossaryData as GlossaryItem[]

export function GlossaryPage() {
  const [domain, setDomain] = useState('全部')

  const domains = useMemo(() => {
    const s = new Set<string>()
    for (const t of terms) if (t.domain) s.add(t.domain)
    return ['全部', ...Array.from(s)]
  }, [])

  const filtered = useMemo(() => {
    if (domain === '全部') return terms
    return terms.filter((t) => t.domain === domain)
  }, [domain])

  return (
    <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          APPENDIX A · VOCABULARY IS CAPABILITY（{terms.length} 术语）
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          提词词汇表：你只能要求你能想象的东西
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          Lauren Tan 强调「词汇即能力」：当你知道精确的领域术语（如 coyote time、information scent、deadlock freedom），一句话就能唤醒模型深层的专业知识，而不必写三段模糊描述。
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {domains.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                domain === d
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-medium'
                  : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--ink)]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <article
            key={t.term}
            className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <code className="font-mono-code text-base font-bold text-[var(--ink)]">
                    {t.term}
                  </code>
                  <div className="text-xs font-semibold text-[var(--accent)] mt-0.5">{t.zh}</div>
                </div>
                <CopyButton text={t.term} label="复制" />
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{t.definition}</p>
            </div>
            <div className="text-[11px] font-mono-code text-[var(--subtle)] pt-2 border-t border-[var(--border)]/60">
              {t.domain}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
