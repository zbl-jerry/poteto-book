import { useEffect, useState, type ReactNode } from 'react'
import {
  BookOpen,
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
} from 'lucide-react'

import articlesData from '../data/articles.json'
import promptsData from '../data/prompts.json'
import interviewsData from '../data/interviews.json'
import glossaryData from '../data/glossary.json'
import homeData from '../data/home.json'

export type ThemeMode = 'paper' | 'sepia' | 'dark'
export type FontScale = 'sm' | 'md' | 'lg'

interface NavItem {
  path: string
  label: string
  badge?: string
  icon: typeof Compass
  matchPrefix?: boolean
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: '序言与心智模型',
    items: [
      { path: '/', label: '卷首 · 核心心智模型', icon: Compass },
      { path: '/clinic', label: '提示词诊所 · 按症施方', badge: String(homeData.clinic.length), icon: Stethoscope },
    ],
  },
  {
    title: '核心正文',
    items: [
      { path: '/articles', label: '第一卷 · X 原创长文', badge: String(articlesData.length), icon: FileText, matchPrefix: true },
      { path: '/prompts', label: '第二卷 · 提示词全集', badge: String(promptsData.length), icon: Sparkles, matchPrefix: true },
      { path: '/interviews', label: '第三卷 · 访谈与演讲', badge: String(interviewsData.length), icon: Mic, matchPrefix: true },
    ],
  },
  {
    title: '工程体系与管理',
    items: [
      { path: '/pstack', label: '第四卷 · pstack 体系', icon: Terminal },
      { path: '/grove', label: '第五卷 · 格鲁夫管理课', icon: Layers },
    ],
  },
  {
    title: '附录与溯源',
    items: [
      { path: '/glossary', label: '附录 A · 提词词汇表', badge: String(glossaryData.length), icon: BookMarked },
      { path: '/sources', label: '附录 B · 硬数字与信源', icon: Database },
    ],
  },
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
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [progress, setProgress] = useState(0)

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

  const SidebarContent = (
    <div className="flex flex-col h-full">
      {/* Book Title / Colophon Header */}
      <div className="px-5 pt-6 pb-4 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-left group cursor-pointer w-full"
        >
          <div className="w-9 h-9 rounded-lg bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center font-serif-book text-lg font-bold shrink-0 shadow-sm">
            P
          </div>
          <div className="min-w-0">
            <div className="font-serif-book text-base font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              poteto-book
            </div>
            <div className="text-[11px] font-mono-code text-[var(--subtle)] truncate">
              Lauren Tan · Agent 工程手记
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
          className="mt-4 w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--surface-2)]/80 hover:bg-[var(--surface-2)] border border-[var(--border)] text-xs text-[var(--muted)] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[var(--subtle)]" />
            <span>搜索全书内容…</span>
          </span>
          <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--subtle)]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Chapter Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="px-2.5 mb-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[var(--subtle)]">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active = isActive(item)
                return (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => handleNav(item.path)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer text-left ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                          : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[11px] font-mono-code px-1.5 py-0.5 rounded-md shrink-0 ${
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
          </div>
        ))}
      </nav>

      {/* Footer Attribution */}
      <div className="px-5 py-3.5 border-t border-[var(--border)] text-[11px] text-[var(--subtle)] flex items-center justify-between gap-2">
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
      </div>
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
            className="w-[280px] max-w-[85vw] h-full bg-[var(--surface)] border-r border-[var(--border)] relative"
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
        {/* Clean, Unobtrusive Top Reading Toolbar */}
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
              title={sidebarOpen ? '收起目录进入专注阅读' : '展开目录'}
            >
              {sidebarOpen ? (
                <>
                  <PanelLeftClose className="w-4 h-4" />
                  <span>专注阅读</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4" />
                  <span>展开目录</span>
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
          </div>

          {/* Right Controls: Search + Font Size + Theme */}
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
            <a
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
            </a>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Subtle Book Colophon Footer */}
        <footer className="mt-16 border-t border-[var(--border)] py-8 px-6 text-center text-xs text-[var(--subtle)]">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-serif-book">
              poteto-book · 持续追踪{' '}
              <a
                href="https://x.com/poteto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                Lauren Tan (@poteto)
              </a>{' '}
              在 X 与公开演讲中的 Agent 工程实践
            </span>
            <span className="inline-flex flex-wrap items-center justify-center gap-3 font-mono-code text-[11px]">
              <a
                href="https://github.com/cursor/plugins/tree/main/pstack"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                pstack 技能仓库
              </a>
              <span>·</span>
              <a
                href="https://github.com/zbl-jerry/poteto-book"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                poteto-book 仓库
              </a>
              <span>·</span>
              <span>按 ⌘K 检索全书</span>
            </span>
          </div>
        </footer>
      </div>
    </div>
  )
}
