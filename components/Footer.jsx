import Link from 'next/link'
import { FiLinkedin, FiInstagram, FiTwitter, FiArrowRight } from 'react-icons/fi'

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Partners', href: '/partners' },
  { label: 'Invest', href: '/invest' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-gold/10 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand — wide column */}
          <div className="md:col-span-5">
            <div className="mb-6">
              <span className="font-serif text-3xl font-bold text-white block leading-none tracking-tight">DEVELOP</span>
              <span className="font-serif text-3xl font-bold text-gold block leading-none tracking-tight">THE SOUTH</span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs mb-8">
              A modern real estate initiative building wealth, opportunity, and legacy across the American South.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all duration-200">
                <FiLinkedin size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all duration-200">
                <FiInstagram size={16} />
              </a>
              <a href="#" aria-label="Twitter / X" className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all duration-200">
                <FiTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/45 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + CTA */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6">Contact</h4>
            <ul className="space-y-3 text-white/45 text-sm mb-8">
              <li>Charlotte, NC & Southeast Region</li>
              <li>
                <a href="mailto:info@developthesouth.com" className="hover:text-white transition-colors duration-200">
                  info@developthesouth.com
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-gold text-gold text-sm font-semibold hover:bg-gold hover:text-navy transition-all duration-200"
            >
              Get In Touch
              <FiArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            &copy; {new Date().getFullYear()} Develop The South. All rights reserved.
          </p>
          <p className="text-white/20 text-xs tracking-wide uppercase">
            Built for the South. Built to Last.
          </p>
        </div>
      </div>
    </footer>
  )
}
