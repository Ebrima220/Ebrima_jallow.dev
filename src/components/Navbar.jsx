import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { useLenis } from 'lenis/react'
import ThemeToggle from './ThemeToggle'

const SECTION_IDS = ['skills', 'about', 'projects', 'tech', 'contact']
const MARKER = 96

function sectionInView() {
  const canScroll = document.documentElement.scrollHeight > window.innerHeight + 8
  const nearBottom = canScroll && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  if (nearBottom) return 'contact'

  let current = ''
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= MARKER) current = id
  }
  return current
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    let frame = 0

    const update = () => {
      setScrolled(window.scrollY > 20)
      if (pathname !== '/') {
        setActive('')
        return
      }

      const hashId = window.location.hash.replace('#', '')
      const target = document.getElementById(hashId)
      const waitingForHash = window.scrollY < 8
        && SECTION_IDS.includes(hashId)
        && target
        && target.getBoundingClientRect().top > MARKER

      if (waitingForHash) {
        setActive(hashId)
        return
      }

      const current = sectionInView()
      setActive((prev) => (prev === current ? prev : current))

      const nextHash = current ? `#${current}` : ''
      if (window.location.hash !== nextHash) {
        const next = `${window.location.pathname}${window.location.search}${nextHash}`
        window.history.replaceState(window.history.state, '', next)
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const links = [
    { hash: 'skills', label: 'Skills' },
    { hash: 'about', label: 'About' },
    { hash: 'projects', label: 'Projects' },
    { hash: 'tech', label: 'Toolkit' },
    { hash: 'contact', label: 'Contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  const scrollHome = () => {
    if (pathname === '/') lenis?.scrollTo(0, { duration: 0.7 })
  }

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-zinc-600/50 bg-zinc-700/95 dark:border-zinc-800 dark:bg-zinc-950/95'
          : 'border-zinc-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-950/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={scrollHome}
          className={`shrink-0 font-bold text-xl tracking-wide ${
            scrolled ? 'text-zinc-200' : 'text-zinc-900 dark:text-zinc-100'
          }`}
        >
          Ebrima <span className="text-teal-600 dark:text-teal-400">Jallow</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {links.map(({ hash, label }) => (
              <SectionLink
                key={hash}
                hash={hash}
                label={label}
                onHome={pathname === '/'}
                active={active === hash}
                className={`transition-colors ${
                  active === hash
                    ? scrolled
                      ? 'font-semibold text-teal-300'
                      : 'font-semibold text-teal-600 dark:text-teal-400'
                    : scrolled
                      ? 'text-zinc-200 hover:text-teal-300'
                      : 'text-zinc-500 hover:text-teal-600 dark:text-zinc-300 dark:hover:text-teal-400'
                }`}
              />
            ))}
          </div>

          <ThemeToggle
            className={scrolled ? 'text-zinc-200' : 'text-zinc-500 dark:text-zinc-300'}
          />

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden transition-colors ${
            scrolled ? 'text-zinc-200' : 'text-zinc-500 dark:text-zinc-300'
          }`}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 flex flex-col gap-4 text-sm text-zinc-500 font-medium dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          {links.map(({ hash, label }) => (
            <SectionLink
              key={hash}
              hash={hash}
              label={label}
              onHome={pathname === '/'}
              onClick={closeMenu}
              active={active === hash}
              className={`transition-colors ${
                active === hash
                  ? 'font-semibold text-teal-600 dark:text-teal-400'
                  : 'hover:text-teal-600 dark:hover:text-teal-400'
              }`}
            />
          ))}
        </div>
      )}
    </nav>
  )
}

function SectionLink({ hash, label, onHome, className, onClick, active }) {
  if (onHome) {
    return (
      <a href={`#${hash}`} onClick={onClick} className={className} aria-current={active ? 'true' : undefined}>
        {label}
      </a>
    )
  }

  return (
    <Link
      to={{ pathname: '/', hash: `#${hash}` }}
      onClick={onClick}
      className={className}
      aria-current={active ? 'true' : undefined}
    >
      {label}
    </Link>
  )
}
