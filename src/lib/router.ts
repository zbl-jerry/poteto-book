import { useEffect, useState, useCallback } from 'react'

export function parseHash(): string {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw || raw === '') return '/'
  return raw.startsWith('/') ? raw : '/' + raw
}

export function navigate(path: string) {
  const normalized = path.startsWith('/') ? path : '/' + path
  if (parseHash() === normalized) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.location.hash = '#' + normalized
}

export function useHashRoute() {
  const [path, setPath] = useState<string>(() => parseHash())

  useEffect(() => {
    const onHashChange = () => {
      setPath(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const go = useCallback((to: string) => {
    navigate(to)
  }, [])

  return { path, go }
}
