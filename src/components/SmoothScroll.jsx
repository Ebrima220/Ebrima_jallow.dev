import { useEffect, useRef } from 'react'
import { ReactLenis } from 'lenis/react'
import { cancelFrame, frame } from 'motion/react'

// Lenis smooths the scroll. Motion drives the frame so scroll-linked
// animations stay on the same loop and do not lag a frame behind.
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    function update({ timestamp }) {
      lenisRef.current?.lenis?.raf(timestamp)
    }

    frame.setup(update, true)
    return () => cancelFrame(update)
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        // Higher lerp catches the wheel faster. 0.1 feels floaty.
        lerp: 0.18,
        smoothWheel: true,
        wheelMultiplier: 1.05,
        anchors: { duration: 0.7, offset: -80 },
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}
