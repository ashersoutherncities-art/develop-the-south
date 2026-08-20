'use client'
import Link from 'next/link'

const nav = [
  { href: '/about', label: 'Mission' },
  { href: '/courses', label: 'Courses' },
  { href: '/mentorship', label: 'Mentorship' },
  { href: '/resources', label: 'Resources' },
  { href: '/events', label: 'Events' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(242,240,236,0.06)', background: 'rgba(255,255,255,0.01)' }}>
      <div className="container" style={{ paddingTop: 'clamp(48px, 8vw, 80px)', paddingBottom: 'clamp(32px, 5vw, 48px)' }}>

        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 'clamp(32px, 5vw, 64px)',
          marginBottom: 'clamp(40px, 6vw, 72px)',
        }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: '#F2F0EC' }}>DEVELOP</span>
              <span style={{
                fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800,
                letterSpacing: '-0.02em', marginLeft: 6,
                background: 'linear-gradient(135deg, #E8C96A 0%, #C9A84C 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>THE SOUTH</span>
            </div>
            <p style={{ color: 'rgba(242,240,236,0.35)', fontSize: 14, lineHeight: 1.8, maxWidth: '32ch' }}>
              Education, mentorship, resources, and events for the next generation of Sunbelt builders.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 20 }}>
              Initiative
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {nav.map(link => (
                <Link key={link.href} href={link.href} style={{
                  fontSize: 14, color: 'rgba(242,240,236,0.45)', textDecoration: 'none', transition: 'color 0.15s',
                }}
                  onMouseOver={e => e.currentTarget.style.color = 'rgba(242,240,236,0.85)'}
                  onMouseOut={e => e.currentTarget.style.color = 'rgba(242,240,236,0.45)'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 20 }}>
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 14, color: 'rgba(242,240,236,0.35)' }}>Charlotte, NC</span>
              <span style={{ fontSize: 14, color: 'rgba(242,240,236,0.35)' }}>Sunbelt Region</span>
              <a href="mailto:info@developthesouth.com" style={{
                fontSize: 14, color: 'rgba(242,240,236,0.45)', textDecoration: 'none',
                transition: 'color 0.15s', marginTop: 8,
              }}
                onMouseOver={e => e.currentTarget.style.color = '#C9A84C'}
                onMouseOut={e => e.currentTarget.style.color = 'rgba(242,240,236,0.45)'}
              >
                info@developthesouth.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(242,240,236,0.06)',
          paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <span style={{ fontSize: 12, color: 'rgba(242,240,236,0.2)' }}>
            &copy; {new Date().getFullYear()} Develop The South. All rights reserved. &middot;{' '}
            <a href="/privacy" style={{ color: 'rgba(242,240,236,0.45)', textDecoration: 'none' }}>
              Privacy Policy
            </a>
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(242,240,236,0.15)' }}>
            The South Deserves Better.
          </span>
        </div>
      </div>
    </footer>
  )
}
