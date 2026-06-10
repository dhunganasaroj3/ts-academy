/**
 * Defer mounting heavy children (Monaco editors) until the placeholder enters
 * the viewport. Returns [containerRef, mounted].
 */
import { useEffect, useRef, useState } from 'react'

export function useLazyMount<T extends HTMLElement>(): [
  React.RefObject<T | null>,
  boolean,
] {
  const ref = useRef<T | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted])

  return [ref, mounted]
}
