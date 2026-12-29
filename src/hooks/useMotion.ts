import { useEffect, useState } from 'react'

/**
 * One-shot entrance animation for `[data-reveal]` elements as they enter view.
 * Elements remain visible by default, so nothing is ever hidden if JS or
 * IntersectionObserver is unavailable, and reduced-motion is respected in CSS.
 */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 },
    )

    document
      .querySelectorAll<HTMLElement>('[data-reveal]')
      .forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [routeKey])
}

/** Tracks page scroll to condense the sticky header. */
export function useScrolled(offset = 16): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}
