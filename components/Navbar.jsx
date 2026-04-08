import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Invest', href: '/invest' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [router.pathname])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span
            className={`font-serif text-xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-forest' : 'text-white'
            }`}
          >
            DEVELOP
          </span>
          <span
            className={`font-serif text-xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-gold' : 'text-gold'
            }`}
          >
            THE SOUTH
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${
                router.pathname === link.href
                  ? 'text-gold'
                  : scrolled
                  ? 'text-charcoal hover:text-gold'
                  : 'text-white hover:text-gold'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary ml-4">
            Partner With Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? 'text-charcoal' : 'text-white'
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-forest absolute top-full left-0 right-0 shadow-xl">
          <div className="flex flex-col px-6 py-8 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-xs font-semibold tracking-widest uppercase transition-colors duration-200 ${
                  router.pathname === link.href ? 'text-gold' : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary text-center mt-2">
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
