import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal
 *
 * Returns a ref to attach to a card element and the current animation class.
 * Cards alternate left/right based on their index in the grid.
 *
 * @param {number} index - Card position in the grid (0-based)
 * @param {number} delay - Animation delay in ms (for staggered entrance)
 */
export function useScrollReveal(index, delay = 0) {
  const ref = useRef(null)
  const [animClass, setAnimClass] = useState('card-hidden')
  // Track whether the card has ever entered — avoids re-triggering entrance
  // animation on the very first render before the observer fires.
  const hasEntered = useRef(false)

  // Even-indexed cards come from the left, odd from the right
  const inClass  = index % 2 === 0 ? 'card-slide-in-left'  : 'card-slide-in-right'
  const outClass = index % 2 === 0 ? 'card-slide-out-left' : 'card-slide-out-right'

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Slide in — apply delay only on first appearance
          el.style.animationDelay = hasEntered.current ? '0ms' : `${delay}ms`
          setAnimClass(inClass)
          hasEntered.current = true
        } else if (hasEntered.current) {
          // Slide out — no delay when leaving
          el.style.animationDelay = '0ms'
          setAnimClass(outClass)
        }
      },
      {
        threshold: 0.15,   // fire when 15% of the card is visible
        rootMargin: '0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [inClass, outClass, delay])

  return { ref, animClass }
}
