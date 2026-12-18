import { useState } from 'react'
import { ExternalLink, ArrowRight } from 'lucide-react'
import homeData from '../data/home.json'
import promptsData from '../data/prompts.json'
import type { HomeData } from '../types'
import { CopyButton } from '../components/CopyButton'

const clinic = (homeData as HomeData).clinic

export function ClinicPage({ onNavigate }: { onNavigate: (to: string) => void }) {
  const [selectedId, setSelectedId] = useState(clinic[0]?.id || '')
  const [showAll, setShowAll] = useState(false)

  const active = clinic.find((c) => c.id === selectedId) || clinic[0]

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      {/* Header */}
      <header className="space-y-3 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] font-mono-code uppercase tracking-widest text-[var(--accent)]">
            PROMPT CLINIC · 交互式提示词诊所
          </div>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="text-xs font-mono-code px-3 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {showAll ? '切换回交互问诊' : '展开全部 8 条速查表'}
          </button>
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          Agent 出错了怎么问？按症状直接抄原版处方
        </h1>
        <p className="text-sm text-[var(--muted)] max-w-2xl leading-relaxed">
          涵盖 8 个最常见的 AI 编程翻车场景。每一条处方都来自 Lauren Tan 的高赞原帖或 pstack 官方文档，点击即可一键复制英文原版提示词直接发给 Agent。
        </p>
      </header>

      {showAll ? (
        <div className="space-y-5">
          {clinic.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-xs font-bold text-[var(--accent)]">
                    0{idx + 1} · {item.tag}
                  </span>
                  {item.badges.map((b) => (
                    <span
                      key={b}
                      className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--muted)]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <CopyButton text={item.prompt} label="复制英文处方" />
              </div>

              <h2 className="font-serif-book text-lg font-bold text-[var(--ink)]">{item.symptom}</h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item.explanation}</p>

              <pre className="p-4 rounded-xl bg-[var(--code-bg)] border border-[var(--border)] font-mono-code text-[13px] leading-relaxed text-[var(--code-ink)] whitespace-pre-wrap break-words">
                {item.prompt}
              </pre>

              {item.sourceUrl && (
                <div className="text-xs text-[var(--subtle)] flex items-center gap-1.5">
                  <span>出处：</span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline font-mono-code"
                  >
                    <span>{item.sourceLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Symptom List */}
          <div className="lg:col-span-5 space-y-2">
            {clinic.map((item, idx) => {
              const selected = item.id === active?.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] shadow-sm'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[11px] font-mono-code font-semibold ${
                        selected ? 'text-[var(--bg)]/80' : 'text-[var(--accent)]'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`text-[11px] font-mono-code ${
                        selected ? 'text-[var(--bg)]/60' : 'text-[var(--subtle)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="text-sm font-medium leading-snug">{item.symptom}</div>
                </button>
              )
            })}
          </div>

          {/* Right Prescription Panel */}
          {active && (
            <div className="lg:col-span-7 lg:sticky lg:top-20 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 space-y-5 shadow-[var(--shadow-sm)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono-code font-semibold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  {active.tag}
                </span>
                {active.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--muted)]"
                  >
                    {b}
                  </span>
                ))}
              </div>

              <h2 className="font-serif-book text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug">
                {active.symptom}
              </h2>

              <p className="prose-book text-[15px]">{active.explanation}</p>

              {/* Verbatim Prompt Box */}
              <div className="rounded-xl bg-[var(--code-bg)] border border-[var(--border)] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[var(--border)] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--subtle)]">
                    Verbatim Prompt · 原版英文提示词
                  </span>
                  <CopyButton text={active.prompt} label="复制 Prompt" />
                </div>
                <pre className="p-4 font-mono-code text-[13.5px] leading-relaxed text-[var(--code-ink)] whitespace-pre-wrap break-words">
                  {active.prompt}
                </pre>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs">
                {active.sourceUrl ? (
                  <a
                    href={active.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-code text-[var(--accent)] hover:underline"
                  >
                    <span>一手出处：{active.sourceLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('/prompts')}
                  className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <span>去第二卷看全部 {promptsData.length} 条</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
