import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#tech', label: 'Toolkit' },
    { href: '#contact', label: 'Contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300"
      style={
        scrolled
          ? { background: 'rgba(63,63,70,0.97)', borderColor: 'rgba(63,63,70,0.5)' }
          : { background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(12px)', borderColor: '#e4e4e7' }
      }
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a
          href="#"
          className="shrink-0 font-bold text-xl tracking-wide"
          style={{ color: scrolled ? '#e4e4e7' : '#18181b' }}
        >
          Ebrima <span className="text-teal-600">Jallow</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="hover:text-teal-600 transition-colors"
              style={{ color: scrolled ? '#e4e4e7' : '#71717a' }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden transition-colors"
          style={{ color: scrolled ? '#e4e4e7' : '#71717a' }}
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

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-4 py-4 flex flex-col gap-4 text-sm text-zinc-500 font-medium">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu} className="hover:text-teal-600 transition-colors">
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
