'use client'
import { useState, useEffect } from 'react'

const navItems = [
  { label: '01. about', href: '#about' },
  { label: '02. experience', href: '#experience' },
  { label: '03. projects', href: '#projects' },
  { label: '04. skills', href: '#skills' },
  { label: '05. contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 2rem',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(5,5,8,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(99,102,241,0.1)' : 'none',
      }}
    >
      {/* Logo */}
      <a href="#" style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 700, fontSize: '14px', color: '#fff',
          }}>M</div>
          <span style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: '#e2e2f0',
            letterSpacing: '0.05em',
          }}>Manish.dev</span>
        </div>
      </a>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
        className="hidden-mobile">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="nav-link"
            style={{ textDecoration: 'none' }}>
            {item.label}
          </a>
        ))}
        <a href="mailto:manishkv2000@gmail.com"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.75rem',
            color: '#6366f1',
            border: '1px solid #6366f1',
            padding: '8px 20px',
            borderRadius: '4px',
            textDecoration: 'none',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.target.style.background = 'rgba(99,102,241,0.1)'
            e.target.style.boxShadow = '0 0 20px rgba(99,102,241,0.2)'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent'
            e.target.style.boxShadow = 'none'
          }}
        >hire me</a>
      </div>

      {/* Mobile menu btn */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="show-mobile"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: '5px',
        }}
      >
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: '22px', height: '1.5px',
            background: '#6366f1',
            transition: 'all 0.3s',
            transform: menuOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' :
                       menuOpen && i === 1 ? 'scaleX(0)' :
                       menuOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'none'
          }} />
        ))}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '70px', left: 0, right: 0,
          background: 'rgba(5,5,8,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(99,102,241,0.2)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link"
              style={{ textDecoration: 'none', fontSize: '1rem' }}
              onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </nav>
  )
}
