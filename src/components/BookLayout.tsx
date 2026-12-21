import { useEffect, useState, type ReactNode } from 'react'
import {
  BookOpen,
  Gamepad2,
  Compass,
  Stethoscope,
  FileText,
  Sparkles,
  Mic,
  Terminal,
  Layers,
  BookMarked,
  Database,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  BookA,
  ExternalLink,
  Menu,
  X,
  Library,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'

import articlesData from '../data/articles.json'
import promptsData from '../data/prompts.json'
import interviewsData from '../data/interviews.json'
import glossaryData from '../data/glossary.json'
import homeData from '../data/home.json'
import { getCategoryDisplayName, useLibraryIndex } from '../lib/library'
import { xqcAdvanced, xqcChapters, xqcPath } from '../lib/xqc'

export type ThemeMode = 'paper' | 'sepia' | 'dark'
export type FontScale = 'sm' | 'md' | 'lg'

interface NavItem {
  path: string
  label: string
  badge?: string
  icon: typeof Compass
  matchPrefix?: boolean
}

const POTETO_ITEMS: NavItem[] = [
  { path: '/clinic', label: '提示词诊所 · 按症施方', badge: String(homeData.clinic.length), icon: Stethoscope },
  { path: '/articles', label: 'X 原创长文精读', badge: String(articlesData.length), icon: FileText, matchPrefix: true },
  { path: '/prompts', label: '提示词与教学帖全集', badge: String(promptsData.length), icon: Sparkles, matchPrefix: true },
  { path: '/interviews', label: '深度访谈与演讲', badge: String(interviewsData.length), icon: Mic, matchPrefix: true },
  { path: '/pstack', label: 'pstack 工程体系', icon: Terminal },
  { path: '/grove', label: '格鲁夫管理课 × Agent', icon: Layers },
  { path: '/glossary', label: '提词词汇表', badge: String(glossaryData.length), icon: BookMarked },
  { path: '/sources', label: '硬数字与一手信源', icon: Database },
]

interface BookLayoutProps {
  path: string
  onNavigate: (to: string) => void
  onOpenSearch: () => void
  theme: ThemeMode
  onChangeTheme: (t: ThemeMode) => void
  fontScale: FontScale
  onChangeFontScale: (s: FontScale) => void
  children: ReactNode
}

export function BookLayout({
  path,
  onNavigate,
  onOpenSearch,
  theme,
  onChangeTheme,
  fontScale,
  onChangeFontScale,
  children,
}: BookLayoutProps) {
  const { data: libIndex } = useLibraryIndex()
  const isXqcBook = path === '/xqc' || path.startsWith('/xqc/')
  const [xqcOpen, setXqcOpen] = useState(isXqcBook)
  useEffect(() => {
    if (isXqcBook) setXqcOpen(true)
  }, [isXqcBook])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  const [potetoOpen, setPotetoOpen] = useState(true)
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({
    pm: true,
    'deep-dive': true,
    engineering: false,
    frontier: false,
    'usage-notes': false,
  })

  // Auto-expand the active library category when navigating into a series
  useEffect(() => {
    if (!libIndex || !path.startsWith('/library/')) return
    const seg = path.slice('/library/'.length).split('/')[0]
    for (const cat of libIndex.categories) {
      if (cat.series.some((s) => s.slug === seg)) {
        setOpenCats((prev) => (prev[cat.slug] ? prev : { ...prev, [cat.slug]: true }))
        break
      }
    }
  }, [libIndex, path])

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 20 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [path])

  const isActive = (item: NavItem) => {
    if (item.path === '/') return path === '/'
    if (item.matchPrefix) return path === item.path || path.startsWith(item.path + '/')
    return path === item.path
  }

  const handleNav = (to: string) => {
    onNavigate(to)
    setMobileOpen(false)
  }

  const toggleCat = (slug: string) => {
    setOpenCats((prev) => ({ ...prev, [slug]: !prev[slug] }))
  }

  const SidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-5 pb-4 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-left group cursor-pointer w-full"
        >
          <div className="w-9 h-9 rounded-lg bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center font-serif-book text-lg font-bold shrink-0 shadow-sm relative">
            P
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] absolute bottom-1.5 right-1.5" />
          </div>
          <div className="min-w-0">
            <div className="font-serif-book text-base font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              poteto-book
            </div>
            <div className="text-[11px] font-mono-code text-[var(--subtle)] truncate">
              AI 编程书架
            </div>
          </div>
        </button>

        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false)
            onOpenSearch()
          }}
          className="mt-3.5 w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--surface-2)]/80 hover:bg-[var(--surface-2)] border border-[var(--border)] text-xs text-[var(--muted)] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 text-[var(--subtle)] shrink-0" />
            <span className="truncate">搜索书架与教程…</span>
          </span>
          <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--subtle)] shrink-0">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3.5 space-y-4">
        {/* Top-level shortcuts */}
        <ul className="space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => handleNav('/')}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer text-left ${
                path === '/'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                  : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Compass className={`w-4 h-4 shrink-0 ${path === '/' ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'}`} />
                <span className="truncate">全景首页 · 学习路线</span>
              </span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => handleNav('/library')}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer text-left ${
                path === '/library'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                  : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Library className={`w-4 h-4 shrink-0 ${path === '/library' ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'}`} />
                <span className="truncate">工程教程库总览</span>
              </span>
              {libIndex && (
                <span className="text-[11px] font-mono-code px-1.5 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--subtle)] shrink-0">
                  {libIndex.totalChapters}
                </span>
              )}
            </button>
          </li>
        </ul>

        <div className="pt-2 border-t border-[var(--border)]/70">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleNav(xqcPath())}
              className={`flex flex-1 items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium cursor-pointer ${
                isXqcBook ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
              }`}
            >
              <Gamepad2 className="w-4 h-4 shrink-0" />
              xQc 书 · Vibe Coding
            </button>
            <button
              type="button"
              aria-label="xQc 书章节"
              aria-expanded={xqcOpen}
              onClick={() => setXqcOpen((v) => !v)}
              className="p-2 rounded-lg text-[var(--muted)] hover:bg-[var(--surface-2)] cursor-pointer"
            >
              {xqcOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
          {xqcOpen && [
            { label: '第一部 · 12 句提示词图鉴', chapters: xqcChapters },
            { label: '第二部 · 进阶篇', chapters: xqcAdvanced },
          ].map(({ label, chapters }) => (
            <div key={label} className="mt-2 ml-3 pl-2 border-l border-[var(--border)]">
              <div className="px-2 py-1 text-[11px] text-[var(--muted)]">{label}</div>
              <ul aria-label={label} className="space-y-0.5">
                {chapters.map(chapter => (
                  <li key={chapter.slug}>
                    <button
                      type="button"
                      aria-current={path === xqcPath(chapter.slug) ? 'page' : undefined}
                      onClick={() => handleNav(xqcPath(chapter.slug))}
                      className={`flex items-baseline gap-2 w-full text-left px-2 py-1.5 rounded-lg text-xs cursor-pointer ${
                        path === xqcPath(chapter.slug)
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                          : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]'
                      }`}
                    >
                      <span className="shrink-0 text-[10px] font-mono-code text-[var(--subtle)]">{chapter.number}</span>
                      <span className="line-clamp-2">{'shortTitle' in chapter ? chapter.shortTitle : chapter.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Section 1: Engineering Tutorials & Deep-Dives */}
        <div className="pt-2 border-t border-[var(--border)]/70">
          <div className="px-2.5 mb-2 flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider text-[var(--subtle)]">
            <span>系统教程与源码拆解</span>
            {libIndex && <span>{libIndex.totalSeries} 系列</span>}
          </div>

          <div className="space-y-1">
            {(libIndex?.categories || []).map((cat) => {
              const expanded = !!openCats[cat.slug]
              return (
                <div key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => toggleCat(cat.slug)}
                    className="w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]/60 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: cat.dot }}
                      />
                      <span className="truncate">{getCategoryDisplayName(cat.slug, cat.name)}</span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0 text-[var(--subtle)]">
                      <span className="text-[10px] font-mono-code">{cat.series.length}</span>
                      {expanded ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {expanded && (
                    <ul className="mt-0.5 ml-3 pl-2.5 border-l border-[var(--border)] space-y-0.5">
                      {cat.series.map((s) => {
                        const active =
                          path === `/library/${s.slug}` || path.startsWith(`/library/${s.slug}/`)
                        return (
                          <li key={s.slug}>
                            <button
                              type="button"
                              onClick={() => handleNav(`/library/${s.slug}`)}
                              className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-[12.5px] transition-colors cursor-pointer text-left ${
                                active
                                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                                  : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
                              }`}
                            >
                              <span className="truncate">{s.name}</span>
                              <span className="text-[10px] font-mono-code text-[var(--subtle)] shrink-0">
                                {s.chapterCount}
                              </span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Section 2: Poteto Book (@poteto) */}
        <div className="pt-2 border-t border-[var(--border)]/70">
          <button
            type="button"
            onClick={() => setPotetoOpen((v) => !v)}
            className="w-full px-2.5 mb-1.5 flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
          >
            <span>土豆书 · @poteto 手记</span>
            {potetoOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>

          {potetoOpen && (
            <ul className="space-y-0.5">
              {POTETO_ITEMS.map((item) => {
                const Icon = item.icon
                const active = isActive(item)
                return (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => handleNav(item.path)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer text-left ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                          : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            active ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded-md shrink-0 ${
                            active
                              ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                              : 'text-[var(--subtle)] bg-[var(--surface-2)]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </nav>

      {/* Footer Attribution */}
      {!isXqcBook && <div className="px-4 py-3 border-t border-[var(--border)] text-[11px] text-[var(--subtle)] flex items-center justify-between gap-2">
        <a
          href="https://x.com/poteto"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors font-mono-code"
        >
          <span>@poteto</span>
          <ExternalLink className="w-3 h-3" />
        </a>
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/cursor/plugins/tree/main/pstack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors font-mono-code"
          >
            <span>pstack</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://github.com/zbl-jerry/poteto-book"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors font-mono-code"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>}
    </div>
  )

  return (
    <div className={`min-h-screen flex bg-[var(--bg)] text-[var(--ink)] reading-${fontScale}`}>
      {/* Top Reading Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-transparent">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Desktop Left Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-[var(--border)] bg-[var(--surface)]/75 backdrop-blur-sm transition-all duration-200 ${
          sidebarOpen ? 'w-[272px]' : 'w-0 overflow-hidden border-r-0'
        }`}
      >
        <div className="sticky top-0 h-screen w-[272px]">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/40 backdrop-blur-[1px]"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-[286px] max-w-[85vw] h-full bg-[var(--surface)] border-r border-[var(--border)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 p-1.5 rounded-md text-[var(--subtle)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="关闭目录"
            >
              <X className="w-4 h-4" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Reading Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top Toolbar */}
        <header className="sticky top-0 z-30 h-13 border-b border-[var(--border)]/80 bg-[var(--bg)]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
              aria-label="打开目录"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden lg:inline-flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
              title={sidebarOpen ? '收起导航进入专注阅读' : '展开导航'}
            >
              {sidebarOpen ? (
                <>
                  <PanelLeftClose className="w-4 h-4" />
                  <span>专注阅读</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4" />
                  <span>展开导航</span>
                </>
              )}
            </button>

            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="hidden lg:inline-flex items-center gap-1.5 ml-1 font-serif-book text-sm font-bold text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>poteto-book</span>
              </button>
            )}

            {/* Quick Mode Pills on Topbar */}
            <div className="hidden sm:flex items-center gap-1 ml-2 pl-2 border-l border-[var(--border)] text-xs">
              <button
                type="button"
                onClick={() => handleNav('/library')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  path.startsWith('/library')
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]'
                }`}
              >
                教程与源码库
              </button>
              <button
                type="button"
                onClick={() => handleNav('/prompts')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  path.startsWith('/prompts') || path === '/clinic'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]'
                }`}
              >
                提示词实战
              </button>
              <button
                type="button"
                onClick={() => handleNav('/pstack')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  path === '/pstack'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]'
                }`}
              >
                pstack
              </button>
              <button
                type="button"
                onClick={() => handleNav(xqcPath())}
                className={`hidden md:block px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  isXqcBook
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]'
                }`}
              >
                xQc 书
              </button>
            </div>
          </div>

          {/* Right Controls: Search + Font Size + Theme + GitHub */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="lg:hidden p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
              aria-label="搜索"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Font Size Switcher */}
            <div
              className="hidden sm:flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-[11px] font-mono-code"
              role="group"
              aria-label="字号调节"
            >
              {(['sm', 'md', 'lg'] as FontScale[]).map((s, idx) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeFontScale(s)}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                    fontScale === s
                      ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            {/* Theme Switcher */}
            <div
              className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
              role="group"
              aria-label="阅读主题"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('paper')}
                title="纸墨（浅色）"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  theme === 'paper'
                    ? 'bg-[var(--surface-2)] text-[var(--accent)]'
                    : 'text-[var(--subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('sepia')}
                title="护眼（羊皮纸）"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  theme === 'sepia'
                    ? 'bg-[var(--surface-2)] text-[var(--accent)]'
                    : 'text-[var(--subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <BookA className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                title="夜读（深色）"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[var(--surface-2)] text-[var(--accent)]'
                    : 'text-[var(--subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* GitHub Repo Link */}
            {!isXqcBook && <a
              href="https://github.com/zbl-jerry/poteto-book"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub 仓库"
              aria-label="GitHub 仓库"
              className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--subtle)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Colophon Footer */}
        {!isXqcBook && <footer className="mt-12 border-t border-[var(--border)] py-7 px-6 text-center text-xs text-[var(--subtle)]">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-serif-book">
              poteto-book · 整合{' '}
              <a
                href="https://x.com/poteto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                Lauren Tan (@poteto)
              </a>{' '}
              工程手记与精选 AI Agent 研发教程库
            </span>
            <span className="inline-flex flex-wrap items-center justify-center gap-3 font-mono-code text-[11px]">
              <a
                href="https://github.com/cursor/plugins/tree/main/pstack"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                pstack
              </a>
              <span>·</span>
              <a
                href="https://github.com/zbl-jerry/poteto-book"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                poteto-book
              </a>
              <span>·</span>
              <span>按 ⌘K 检索全站</span>
            </span>
          </div>
        </footer>}
      </div>
    </div>
  )
}
