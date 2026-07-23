import { useEffect, useRef, useState } from 'react'

export default function About() {
  const imgRef = useRef(null)
  const [offset, setOffset] = useState(80)   // starts pushed down
  const [opacity, setOpacity] = useState(0)  // starts invisible

  useEffect(() => {
    const handleScroll = () => {
      if (!imgRef.current) return
      const rect = imgRef.current.getBoundingClientRect()
      const windowH = window.innerHeight

      // How far the image has entered the viewport (0 = just entering, 1 = fully visible)
      const progress = Math.min(Math.max((windowH - rect.top) / (windowH * 0.7), 0), 1)

      setOpacity(progress)
      setOffset((1 - progress) * 80) // slides up from 80px to 0px
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // run once on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="about" className="py-20 bg-zinc-100">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-semibold mb-6">About Me</h2>
          <div className="text-lg text-zinc-600 space-y-4">
            <p>I'm a front-end developer passionate about building responsive and user-friendly websites that look great on any device.</p>
            <p>I work with HTML, Tailwind CSS, JavaScript, and TypeScript, constantly applying these skills to real-world projects that challenge me to grow and think like a professional developer.</p>
            <p>Every day is an opportunity to sharpen my craft — whether that's writing cleaner code, improving UI details, or picking up a new technique. I'm driven by the satisfaction of turning ideas into polished, functional interfaces that people actually enjoy using.</p>
          </div>
        </div>

        <div className="flex justify-center" ref={imgRef}>
          <img
            src="/images/about-image.jpeg"
            alt="Ebrima Jallow"
            className="about-img rounded-3xl shadow-lg w-64 sm:w-80 md:w-96 object-cover aspect-[4/5]"
            style={{
              opacity,
              transform: `translateY(${offset}px)`,
              transition: 'box-shadow 0.4s ease, filter 0.4s ease',
            }}
          />
        </div>
      </div>
    </section>
  )
}
