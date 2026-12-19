import { useCallback, useEffect, useState } from 'react'

export interface LibraryChapterMeta {
  slug: string
  label: string
  title: string
  wordCount: number
  pinned: boolean
  updatedAt?: string | null
  snippet?: string
}

export interface LibraryAttachment {
  filename?: string
  title?: string
  url?: string
  mimeType?: string
}

export interface LibrarySeries {
  slug: string
  name: string
  description: string
  chapterCount: number
  totalWords: number
  updatedAt?: string | null
  attachments?: LibraryAttachment[]
  chapters: LibraryChapterMeta[]
}

export interface LibraryCategory {
  slug: string
  name: string
  dot: string
  series: LibrarySeries[]
}

export interface LibraryIndex {
  syncedAt: string
  totalCategories: number
  totalSeries: number
  totalChapters: number
  categories: LibraryCategory[]
}

export interface LibraryChapterNav {
  slug: string
  label: string
  title: string
}

export interface LibraryChapterContent {
  seriesSlug: string
  seriesName: string
  categorySlug: string
  categoryName: string
  slug: string
  label: string
  title: string
  wordCount: number
  contentMd: string
  sourceUrl?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
  prev?: LibraryChapterNav | null
  next?: LibraryChapterNav | null
}

let cachedIndex: LibraryIndex | null = null
let indexPromise: Promise<LibraryIndex> | null = null
const seriesBundleCache = new Map<string, Record<string, LibraryChapterContent>>()
const seriesBundlePromises = new Map<string, Promise<Record<string, LibraryChapterContent>>>()
const chapterCache = new Map<string, LibraryChapterContent>()

export async function fetchLibraryIndex(): Promise<LibraryIndex> {
  if (cachedIndex) return cachedIndex
  if (!indexPromise) {
    indexPromise = fetch('./library/index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<LibraryIndex>
      })
      .then((data) => {
        cachedIndex = data
        return data
      })
      .catch((err) => {
        indexPromise = null
        throw err
      })
  }
  return indexPromise
}

async function fetchSeriesBundle(
  seriesSlug: string
): Promise<Record<string, LibraryChapterContent>> {
  const hit = seriesBundleCache.get(seriesSlug)
  if (hit) return hit
  let p = seriesBundlePromises.get(seriesSlug)
  if (!p) {
    p = fetch(`./library/series/${encodeURIComponent(seriesSlug)}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`无法加载系列内容 (${res.status})`)
        return res.json() as Promise<Record<string, LibraryChapterContent>>
      })
      .then((bundle) => {
        seriesBundleCache.set(seriesSlug, bundle)
        for (const [slug, ch] of Object.entries(bundle)) {
          chapterCache.set(`${seriesSlug}/${slug}`, ch)
        }
        return bundle
      })
      .catch((err) => {
        seriesBundlePromises.delete(seriesSlug)
        throw err
      })
    seriesBundlePromises.set(seriesSlug, p)
  }
  return p
}

export async function fetchChapter(
  seriesSlug: string,
  chapterSlug: string
): Promise<LibraryChapterContent> {
  const key = `${seriesSlug}/${chapterSlug}`
  const hit = chapterCache.get(key)
  if (hit) return hit
  const bundle = await fetchSeriesBundle(seriesSlug)
  const ch = bundle[chapterSlug]
  if (!ch) throw new Error(`章节不存在 (${seriesSlug}/${chapterSlug})`)
  return ch
}

export function useLibraryIndex() {
  const [data, setData] = useState<LibraryIndex | null>(cachedIndex)
  const [loading, setLoading] = useState(!cachedIndex)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cachedIndex) {
      setData(cachedIndex)
      setLoading(false)
      return
    }
    let alive = true
    fetchLibraryIndex()
      .then((res) => {
        if (alive) {
          setData(res)
          setLoading(false)
        }
      })
      .catch((err: Error) => {
        if (alive) {
          setError(err.message)
          setLoading(false)
        }
      })
    return () => {
      alive = false
    }
  }, [])

  return { data, loading, error }
}

export function useChapter(seriesSlug: string, chapterSlug: string) {
  const key = `${seriesSlug}/${chapterSlug}`
  const [data, setData] = useState<LibraryChapterContent | null>(() => chapterCache.get(key) || null)
  const [loading, setLoading] = useState(!chapterCache.has(key))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const hit = chapterCache.get(key)
    if (hit) {
      setData(hit)
      setLoading(false)
      setError(null)
      return
    }
    let alive = true
    setLoading(true)
    setError(null)
    fetchChapter(seriesSlug, chapterSlug)
      .then((res) => {
        if (alive) {
          setData(res)
          setLoading(false)
        }
      })
      .catch((err: Error) => {
        if (alive) {
          setError(err.message)
          setLoading(false)
        }
      })
    return () => {
      alive = false
    }
  }, [key, seriesSlug, chapterSlug])

  return { data, loading, error }
}

export interface RecentReadItem {
  seriesSlug: string
  seriesName: string
  chapterSlug: string
  chapterTitle: string
  timestamp: number
}

const READ_KEY = 'poteto-book-read-chapters'
const RECENT_KEY = 'poteto-book-recent-reads'

function loadReadSet(): Set<string> {
  try {
    const raw = localStorage.getItem(READ_KEY)
    if (!raw) return new Set()
    return new Set(JSON.parse(raw) as string[])
  } catch {
    return new Set()
  }
}

function loadRecent(): RecentReadItem[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    if (!raw) return []
    return JSON.parse(raw) as RecentReadItem[]
  } catch {
    return []
  }
}

export function useReadProgress() {
  const [readSet, setReadSet] = useState<Set<string>>(() => loadReadSet())
  const [recent, setRecent] = useState<RecentReadItem[]>(() => loadRecent())

  const markRead = useCallback((seriesSlug: string, chapterSlug: string, read = true) => {
    const key = `${seriesSlug}/${chapterSlug}`
    setReadSet((prev) => {
      const next = new Set(prev)
      if (read) next.add(key)
      else next.delete(key)
      try {
        localStorage.setItem(READ_KEY, JSON.stringify(Array.from(next)))
      } catch {}
      return next
    })
  }, [])

  const recordRecent = useCallback((item: Omit<RecentReadItem, 'timestamp'>) => {
    setRecent((prev) => {
      const filtered = prev.filter(
        (x) => !(x.seriesSlug === item.seriesSlug && x.chapterSlug === item.chapterSlug)
      )
      const next = [{ ...item, timestamp: Date.now() }, ...filtered].slice(0, 8)
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }, [])

  const isRead = useCallback(
    (seriesSlug: string, chapterSlug: string) => readSet.has(`${seriesSlug}/${chapterSlug}`),
    [readSet]
  )

  return { readSet, recent, markRead, recordRecent, isRead }
}

export function formatWordCount(words: number): string {
  if (!words || words <= 0) return '—'
  if (words >= 10000) return `${(words / 10000).toFixed(1)} 万字`
  return `${words.toLocaleString()} 字`
}

export function estimateMinutes(words: number): number {
  return Math.max(1, Math.round((words || 400) / 420))
}

export function getCategoryDisplayName(slug: string, fallback: string): string {
  if (slug === 'pm') return 'AI Agent 实战与专栏'
  return fallback
}
