import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Reset the main scroll container on route change. */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.getElementById('main-scroll')?.scrollTo(0, 0)
  }, [pathname])
  return null
}
