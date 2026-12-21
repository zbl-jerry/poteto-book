import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Sparkles,
  Mic,
  Terminal,
  BookOpen,
  Hash,
  Stethoscope,
  Library,
  BookMarked,
} from 'lucide-react'
import articlesData from '../data/articles.json'
import promptsData from '../data/prompts.json'
import interviewsData from '../data/interviews.json'
import pstackData from '../data/pstack.json'
import homeData from '../data/home.json'
import glossaryData from '../data/glossary.json'
import groveData from '../data/grove.json'
import { getCategoryDisplayName, useLibraryIndex } from '../lib/library'
import { xqcAdvanced, xqcChapters, xqcTitle, xqcDescription, xqcPath } from '../lib/xqc'
import type {
  ArticleItem,
  GlossaryItem,
  GroveData,
  HomeData,
  InterviewItem,
  PromptItem,
  PstackData,
} from '../types'

type SearchScope = 'all' | 'library' | 'prompts' | 'poteto' | 'xqc'

interface SearchItem {
  id: string
  scope: Exclude<SearchScope, 'all'>
  type:
    | 'series'
    | 'chapter'
    | 'article'
    | 'prompt'
    | 'interview'
    | 'skill'
    | 'principle'
    | 'clinic'
    | 'grove'
    | 'glossary'
  typeLabel: string
  title: string
  subtitle: string
  route: string
  searchText: string
}

const articles = articlesData as ArticleItem[]
const prompts = promptsData as PromptItem[]
const interviews = interviewsData as InterviewItem[]
const pstack = pstackData as PstackData
const home = homeData as HomeData
const glossary = glossaryData as GlossaryItem[]
const grove = groveData as GroveData

function buildStaticIndex(): SearchItem[] {
  const items: SearchItem[] = [{
    id: 'xqc',
    scope: 'xqc',
    type: 'chapter',
    typeLabel: 'xQc 书 · 目录',
    title: xqcTitle,
    subtitle: xqcDescription,
    route: xqcPath(),
    searchText: `xqc vibecoding vibe coding ${xqcTitle} ${xqcDescription}`.toLowerCase(),
  }]
  for (const chapter of [...xqcChapters, ...xqcAdvanced]) {
    const label = 'phrase' in chapter ? chapter.phrase : '进阶篇'
    const keywords = 'part' in chapter ? chapter.part : chapter.shortTitle
    items.push({
      id: `xqc-${chapter.slug}`,
      scope: 'xqc',
      type: 'chapter',
      typeLabel: `xQc 书 · ${chapter.number} · ${label}`,
      title: chapter.title,
      subtitle: chapter.summary,
      route: xqcPath(chapter.slug),
      searchText: `xqc vibecoding vibe coding ${chapter.number} ${label} ${keywords} ${chapter.title} ${chapter.summary} ${chapter.searchText}`.toLowerCase(),
    })
  }

  for (const a of articles) {
    items.push({
      id: `art-${a.slug}`,
      scope: 'poteto',
      type: 'article',
      typeLabel: '土豆书 · X 长文',
      title: a.title,
      subtitle: a.titleEn || a.thesis.slice(0, 80),
      route: `/articles/${a.slug}`,
      searchText: `${a.title} ${a.titleEn} ${a.thesis} ${a.takeaways.join(' ')} ${a.concepts.join(' ')}`.toLowerCase(),
    })
  }

  for (const p of prompts) {
    items.push({
      id: `prm-${p.slug}`,
      scope: 'prompts',
      type: 'prompt',
      typeLabel: `提示词 · ${p.category}`,
      title: p.title,
      subtitle: p.summary.slice(0, 90),
      route: `/prompts/${p.slug}`,
      searchText: `${p.title} ${p.titleEn} ${p.category} ${p.summary} ${p.verbatim} ${p.insight}`.toLowerCase(),
    })
  }

  for (const iv of interviews) {
    items.push({
      id: `iv-${iv.slug}`,
      scope: 'poteto',
      type: 'interview',
      typeLabel: `土豆书 · 访谈`,
      title: iv.title,
      subtitle: iv.summary.slice(0, 90),
      route: `/interviews/${iv.slug}`,
      searchText: `${iv.title} ${iv.titleEn} ${iv.channel} ${iv.summary} ${iv.topics.join(' ')}`.toLowerCase(),
    })
  }

  for (const c of home.clinic) {
    items.push({
      id: `cl-${c.id}`,
      scope: 'prompts',
      type: 'clinic',
      typeLabel: `提示词诊所 · ${c.tag}`,
      title: c.symptom,
      subtitle: c.prompt.slice(0, 80),
      route: `/clinic`,
      searchText: `${c.tag} ${c.symptom} ${c.explanation} ${c.prompt}`.toLowerCase(),
    })
  }

  for (const s of pstack.skills) {
    items.push({
      id: `sk-${s.name}`,
      scope: 'poteto',
      type: 'skill',
      typeLabel: 'pstack 技能',
      title: s.name,
      subtitle: s.tagline,
      route: `/pstack`,
      searchText: `${s.name} ${s.tagline} ${s.description}`.toLowerCase(),
    })
  }

  for (const pr of pstack.principles) {
    items.push({
      id: `pr-${pr.nameEn}`,
      scope: 'poteto',
      type: 'principle',
      typeLabel: 'pstack 原则',
      title: `${pr.nameEn} · ${pr.nameZh}`,
      subtitle: pr.description,
      route: `/pstack`,
      searchText: `${pr.nameEn} ${pr.nameZh} ${pr.description} ${pr.prompt}`.toLowerCase(),
    })
  }

  for (const pi of grove.pillars) {
    items.push({
      id: `gr-${pi.id}`,
      scope: 'poteto',
      type: 'grove',
      typeLabel: '格鲁夫管理课',
      title: pi.title,
      subtitle: pi.paragraphs[0]?.slice(0, 80) || '',
      route: `/grove`,
      searchText: `${pi.title} ${pi.paragraphs.join(' ')}`.toLowerCase(),
    })
  }

  for (const g of glossary) {
    items.push({
      id: `gl-${g.term}`,
      scope: 'poteto',
      type: 'glossary',
      typeLabel: `词汇 · ${g.domain}`,
      title: `${g.term}（${g.zh}）`,
      subtitle: g.definition,
      route: `/glossary`,
      searchText: `${g.term} ${g.zh} ${g.definition} ${g.domain}`.toLowerCase(),
    })
  }

  return items
}

const STATIC_ITEMS = buildStaticIndex()

function TypeIcon({ type }: { type: SearchItem['type'] }) {
  const cls = 'w-4 h-4 shrink-0 text-[var(--accent)]'
  switch (type) {
    case 'series':
      return <Library className={cls} />
    case 'chapter':
      return <BookMarked className={cls} />
    case 'article':
      return <FileText className={cls} />
    case 'prompt':
      return <Sparkles className={cls} />
    case 'interview':
      return <Mic className={cls} />
    case 'skill':
    case 'principle':
      return <Terminal className={cls} />
    case 'clinic':
      return <Stethoscope className={cls} />
    case 'grove':
      return <BookOpen className={cls} />
    default:
      return <Hash className={cls} />
  }
}

interface SearchModalProps {
  open: boolean
  onClose: () => void
  onNavigate: (route: string) => void
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const { data: libIndex } = useLibraryIndex()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<SearchScope>('all')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allItems = useMemo(() => {
    const items: SearchItem[] = []
    if (libIndex) {
      for (const cat of libIndex.categories) {
        const catName = getCategoryDisplayName(cat.slug, cat.name)
        for (const s of cat.series) {
          items.push({
            id: `ser-${s.slug}`,
            scope: 'library',
            type: 'series',
            typeLabel: `系列 · ${catName}`,
            title: s.name,
            subtitle: `${s.chapterCount} 篇 · ${s.description}`,
            route: `/library/${s.slug}`,
            searchText: `${s.name} ${s.description} ${catName} ${s.slug}`.toLowerCase(),
          })
          for (const ch of s.chapters) {
            items.push({
              id: `ch-${s.slug}-${ch.slug}`,
              scope: 'library',
              type: 'chapter',
              typeLabel: s.name,
              title: ch.title,
              subtitle: ch.snippet || `${catName} · ${ch.label}`,
              route: `/library/${s.slug}/${ch.slug}`,
              searchText: `${ch.title} ${ch.snippet || ''} ${s.name} ${catName} ${ch.label}`.toLowerCase(),
            })
          }
        }
      }
    }
    return [...items, ...STATIC_ITEMS]
  }, [libIndex])

  const results = useMemo(() => {
    const pool = scope === 'all' ? allItems : allItems.filter((i) => i.scope === scope)
    const q = query.trim().toLowerCase()
    if (scope === 'xqc' && !q) return pool
    if (!q) return pool.slice(0, 12)
    const tokens = q.split(/\s+/).filter(Boolean)
    const matches = pool.filter((item) => tokens.every((t) => item.searchText.includes(t)))
    return scope === 'xqc' ? matches : matches.slice(0, 24)
  }, [allItems, query, scope])

  useEffect(() => {
    if (open) {
      setQuery('')
      setScope('all')
      setActiveIdx(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query, scope])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => Math.min(i + 1, Math.max(results.length - 1, 0)))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault()
        onNavigate(results[activeIdx].route)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, activeIdx, onClose, onNavigate])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--subtle)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜全站 · xQc、土豆书、Claude Code、Rust…"
            className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--subtle)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
            aria-label="关闭搜索"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope Filter Pills */}
        <div className="px-4 py-2 border-b border-[var(--border)]/70 bg-[var(--surface-2)]/40 flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              ['all', '全部'],
              ['library', '教程与源码'],
              ['prompts', '提示词与诊所'],
              ['poteto', '土豆书'],
              ['xqc', 'xQc 书'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setScope(key)}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                scope === key
                  ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="max-h-[56vh] overflow-y-auto divide-y divide-[var(--border)]/60">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--subtle)]">
              未找到与「{query}」相关的内容
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.route)
                  onClose()
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                  idx === activeIdx ? 'bg-[var(--surface-2)]' : 'bg-transparent'
                }`}
              >
                <div className="mt-0.5">
                  <TypeIcon type={item.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-mono-code text-[var(--accent)] truncate">
                      {item.typeLabel}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)] truncate">{item.title}</div>
                  {item.subtitle && (
                    <div className="text-xs text-[var(--muted)] truncate mt-0.5">{item.subtitle}</div>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--subtle)] shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-[var(--surface-2)]/60 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono-code text-[var(--subtle)]">
          <span>↑↓ 选择 · Enter 跳转 · Esc 关闭</span>
          <span>共索引 {allItems.length} 条知识节点</span>
        </div>
      </div>
    </div>
  )
}
