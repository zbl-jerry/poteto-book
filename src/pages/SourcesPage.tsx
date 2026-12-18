import { ExternalLink } from 'lucide-react'
import factsData from '../data/facts.json'
import sourcesData from '../data/sources.json'
import type { FactGroup, SourceSection } from '../types'

const facts = factsData as FactGroup[]
const sources = sourcesData as SourceSection[]

export function SourcesPage() {
  return (
    <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-12">
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
          APPENDIX B · FACTS & PRIMARY SOURCES
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          硬数字台账与一手信源
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
          本书收录的所有数据与观点均直接溯源至 Lauren Tan (@poteto) 的 X 原帖、公开访谈视频时间戳与开源仓库。后续内容将持续追踪{' '}
          <a
            href="https://x.com/poteto"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline font-mono-code"
          >
            x.com/poteto
          </a>{' '}
          进行迭代更新。
        </p>
      </header>

      {/* Hard Numbers Ledger */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
            公开披露的硬数字（带秒数出处）
          </h2>
          <p className="text-xs text-[var(--subtle)]">
            点击右侧时间戳可直接跳转至原视频对应秒数核验。
          </p>
        </div>

        <div className="space-y-6">
          {facts.map((group) => (
            <div key={group.source} className="space-y-2.5">
              <h3 className="text-xs font-mono-code uppercase tracking-wider text-[var(--subtle)] font-semibold">
                {group.source}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4"
                  >
                    <span className="font-mono-code text-lg font-bold text-[var(--ink)] shrink-0 tabular-nums">
                      {item.value}
                    </span>
                    <span className="text-sm text-[var(--ink-2)] flex-1">
                      {item.label}
                      {item.note && (
                        <span className="block text-xs text-[var(--muted)] mt-0.5">
                          {item.note}
                        </span>
                      )}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono-code text-[var(--accent)] hover:underline shrink-0"
                      >
                        <span>{item.linkLabel || '核验出处'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Primary Source Index */}
      <section className="space-y-6 pt-8 border-t border-[var(--border)]">
        <h2 className="font-serif-book text-2xl font-bold text-[var(--ink)]">
          全量一手信源索引
        </h2>

        <div className="space-y-6">
          {sources.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 space-y-3"
            >
              <h3 className="font-serif-book text-lg font-bold text-[var(--ink)]">{sec.title}</h3>
              <ul className="divide-y divide-[var(--border)]/60">
                {sec.links.map((link, idx) => (
                  <li key={idx} className="py-2.5 flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-[var(--ink-2)] line-clamp-2">{link.context || link.text}</span>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono-code text-[var(--accent)] hover:underline shrink-0"
                    >
                      <span>{link.text.slice(0, 24)}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
