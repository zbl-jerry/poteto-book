import { useEffect, useState } from 'react'
import { useHashRoute } from './lib/router'
import { BookLayout, type FontScale, type ThemeMode } from './components/BookLayout'
import { SearchModal } from './components/SearchModal'
import { XqcPage } from './pages/XqcPage'
import { xqcPath, xqcTitle } from './lib/xqc'
import { HomePage } from './pages/HomePage'
import { ClinicPage } from './pages/ClinicPage'
import { ArticlesListPage, ArticleDetailPage } from './pages/ArticlesPage'
import { PromptsListPage, PromptDetailPage } from './pages/PromptsPage'
import { InterviewsListPage, InterviewDetailPage } from './pages/InterviewsPage'
import { PstackPage } from './pages/PstackPage'
import { GrovePage } from './pages/GrovePage'
import { GlossaryPage } from './pages/GlossaryPage'
import { SourcesPage } from './pages/SourcesPage'
import {
  ChapterReaderPage,
  LibraryIndexPage,
  SeriesOverviewPage,
} from './pages/LibraryPage'

function loadStorage<T extends string>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return (v as T) || fallback
  } catch {
    return fallback
  }
}

export function App() {
  const { path: hashPath, go } = useHashRoute()
  const xqcRoute = /^\/(?:library\/)?xqc(?:\/([^/]*))?\/?$/.exec(hashPath)
  const path = xqcRoute ? xqcPath(xqcRoute[1]) : hashPath

  useEffect(() => {
    if (path !== hashPath) window.location.replace('#' + path)
  }, [path, hashPath])

  useEffect(() => {
    document.title = path === '/xqc' || path.startsWith('/xqc/')
      ? `${xqcTitle} · poteto-book`
      : 'poteto-book · AI 编程书架'
  }, [path])

  const [searchOpen, setSearchOpen] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>(() => loadStorage('poteto-book-theme', 'paper'))
  const [fontScale, setFontScale] = useState<FontScale>(() =>
    loadStorage('poteto-book-font', 'md')
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('poteto-book-theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem('poteto-book-font', fontScale)
    } catch {}
  }, [fontScale])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomePage onNavigate={go} onOpenSearch={() => setSearchOpen(true)} />
    }
    if (path === '/xqc' || path.startsWith('/xqc/')) {
      return <XqcPage chapterSlug={path.split('/')[2] || undefined} onNavigate={go} />
    }
    if (path === '/library') {
      return <LibraryIndexPage onNavigate={go} />
    }
    if (path.startsWith('/library/category/')) {
      const catSlug = path.slice('/library/category/'.length)
      return <LibraryIndexPage initialCategory={catSlug} onNavigate={go} />
    }
    if (path.startsWith('/library/')) {
      const parts = path.slice('/library/'.length).split('/').filter(Boolean)
      if (parts.length === 1) {
        return <SeriesOverviewPage seriesSlug={decodeURIComponent(parts[0])} onNavigate={go} />
      }
      if (parts.length >= 2) {
        return (
          <ChapterReaderPage
            seriesSlug={decodeURIComponent(parts[0])}
            chapterSlug={decodeURIComponent(parts[1])}
            theme={theme}
            onNavigate={go}
          />
        )
      }
    }
    if (path === '/clinic') return <ClinicPage onNavigate={go} />
    if (path === '/articles') return <ArticlesListPage onNavigate={go} />
    if (path.startsWith('/articles/')) {
      return <ArticleDetailPage slug={path.slice('/articles/'.length)} onNavigate={go} />
    }
    if (path === '/prompts') return <PromptsListPage onNavigate={go} />
    if (path.startsWith('/prompts/')) {
      return <PromptDetailPage slug={path.slice('/prompts/'.length)} onNavigate={go} />
    }
    if (path === '/interviews') return <InterviewsListPage onNavigate={go} />
    if (path.startsWith('/interviews/')) {
      return <InterviewDetailPage slug={path.slice('/interviews/'.length)} onNavigate={go} />
    }
    if (path === '/pstack') return <PstackPage />
    if (path === '/grove') return <GrovePage />
    if (path === '/glossary') return <GlossaryPage />
    if (path === '/sources') return <SourcesPage />
    return <HomePage onNavigate={go} onOpenSearch={() => setSearchOpen(true)} />
  }

  return (
    <>
      <BookLayout
        path={path}
        onNavigate={go}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onChangeTheme={setTheme}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
      >
        {renderPage()}
      </BookLayout>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </>
  )
}

export default App
