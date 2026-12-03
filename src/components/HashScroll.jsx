import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLenis } from 'lenis/react'

// Runs when the path changes, including a hash on that navigation.
// In-page # links stay as normal anchors so Lenis can scroll them.
export default function HashScroll() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  const hashRef = useRef(hash)

  lenisRef.current = lenis
  hashRef.current = hash

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentHash = hashRef.current
      const currentLenis = lenisRef.current

      if (currentHash) {
        const target = document.querySelector(currentHash)
        if (!target) return
        if (currentLenis) currentLenis.scrollTo(target, { duration: 0.7, offset: -80 })
        else target.scrollIntoView()
        return
      }

      if (currentLenis) currentLenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }, 40)

    return () => window.clearTimeout(timer)
  }, [pathname])

  return null
}
