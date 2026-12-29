import { useEffect, useState } from 'react'

/** Hash routes work on any static host (including GitHub Pages subdirectories). */
export type Route =
  | { name: 'home'; anchor?: string }
  | { name: 'catalog'; categorySlug?: string }
  | { name: 'product'; slug: string }
  | { name: 'builder' }
  | { name: 'order' }
  | { name: 'cms' }

function parseHash(hash: string): { route: Route; key: string } {
  const raw = hash.replace(/^#/, '')
  if (raw.startsWith('/')) {
    const parts = raw.split('/').filter(Boolean)
    const key = '/' + parts.join('/')
    if (parts[0] === 'catalog') {
      return {
        route: { name: 'catalog', categorySlug: parts[1] },
        key,
      }
    }
    if (parts[0] === 'product' && parts[1]) {
      return { route: { name: 'product', slug: decodeURIComponent(parts[1]) }, key }
    }
    if (parts[0] === 'builder') return { route: { name: 'builder' }, key }
    if (parts[0] === 'order') return { route: { name: 'order' }, key }
    if (parts[0] === 'dev' && parts[1] === 'cms') {
      return { route: { name: 'cms' }, key }
    }
    return { route: { name: 'home' }, key: '/' }
  }
  // Legacy informational anchors (#about, #gallery, etc.) stay on the homepage.
  return { route: { name: 'home', anchor: raw || undefined }, key: '/' }
}

export function useHashRoute() {
  const [state, setState] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => setState(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    const id = state.route.name === 'home' ? state.route.anchor : undefined
    if (id) {
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 40)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [state.key, state.route])

  return state.route
}

export function navigate(path: string) {
  const target = path.startsWith('#') ? path : `#${path}`
  if (window.location.hash === target) return
  window.location.hash = target
}
