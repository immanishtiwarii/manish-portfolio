'use client'
import { useEffect, useState, useRef } from 'react'

const roles = [
  'Senior Frontend Developer',
  'Full-Stack Engineer',
  'React & Next.js Expert',
  'UI Architecture Specialist',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  // Typewriter
  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 40 : 80

    const timer = setTimeout(() => {
      if (!isDeleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1))
      } else if (!isDeleting && displayed.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1800)
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(displayed.slice(0, -1))
      } else if (isDeleting && displayed.length === 0) {
        setIsDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayed, isDeleting, roleIndex])

  // Cursor glow
  useEffect(() => {
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 2rem',
      }}
    >
      {/* Cursor glow */}
      <div className="cursor-glow" style={{
        left: cursorPos.x, top: cursorPos.y,
        position: 'fixed',
      }} />

      {/* Hero grid bg */}
      <div className="hero-grid" style={{
        position: 'absolute', inset: 0, zIndex: 0,
        opacity: 0.4,
      }} />

      {/* Orbs */}
      <div style={{
        position: 'absolute',
        top: '15%', right: '10%',
        width: '500px', height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%', left: '5%',
        width: '350px', height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float 10s ease-in-out infinite reverse',
        zIndex: 0,
      }} />

      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        position: 'relative',
        zIndex: 1,
        paddingTop: '80px',
      }}>

        {/* Status */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 16px',
          border: '1px solid rgba(34,197,94,0.3)',
          borderRadius: '100px',
          marginBottom: '2rem',
          background: 'rgba(34,197,94,0.05)',
          animation: 'fadeIn 1s ease forwards',
        }}>
          <div className="status-dot" />
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.7rem',
            color: '#22c55e',
            letterSpacing: '0.15em',
          }}>AVAILABLE FOR OPPORTUNITIES</span>
        </div>

        {/* Greeting */}
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          color: '#6366f1',
          fontSize: '1rem',
          marginBottom: '1rem',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.2s ease forwards',
        }}>
          <span style={{ color: '#a855f7' }}>const</span>{' '}
          developer{' '}
          <span style={{ color: '#6366f1' }}>=</span>{' '}
          <span style={{ color: '#06b6d4' }}>&#123;</span>
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontWeight: 800,
          lineHeight: 1,
          marginBottom: '0.5rem',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.3s ease forwards',
          letterSpacing: '-0.02em',
        }}>
          <span className="gradient-text">Manish</span>
          <br />
          <span style={{ color: '#e2e2f0' }}>Kr. Tiwari</span>
        </h1>

        {/* Role typewriter */}
        <div style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(1.2rem, 3vw, 2rem)',
          color: '#8888aa',
          marginBottom: '2rem',
          height: '3rem',
          display: 'flex',
          alignItems: 'center',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.4s ease forwards',
        }}>
          <span style={{ color: '#e2e2f0' }}>{displayed}</span>
          <span style={{
            display: 'inline-block',
            width: '2px',
            height: '1.5em',
            background: '#6366f1',
            marginLeft: '4px',
            animation: 'blink 1s infinite',
          }} />
        </div>

        {/* Bio */}
        <p style={{
          maxWidth: '580px',
          color: '#8888aa',
          fontSize: '1rem',
          lineHeight: 1.8,
          marginBottom: '3rem',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.5s ease forwards',
        }}>
          Senior Frontend / Full-Stack Developer with{' '}
          <span style={{ color: '#6366f1' }}>3.5+ years</span> building scalable
          React & Next.js applications. Specializing in UI architecture, state management,
          API integrations, and production-ready deployments.
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex', gap: '1rem', flexWrap: 'wrap',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.6s ease forwards',
        }}>
          <a href="#projects"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 32px',
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              color: '#fff',
              borderRadius: '6px',
              textDecoration: 'none',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 600,
              fontSize: '0.9rem',
              transition: 'all 0.3s',
              boxShadow: '0 0 30px rgba(99,102,241,0.3)',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            View Work
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 32px',
              color: '#6366f1',
              border: '1px solid rgba(99,102,241,0.4)',
              borderRadius: '6px',
              textDecoration: 'none',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 600,
              fontSize: '0.9rem',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
              e.currentTarget.style.borderColor = '#6366f1'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'
            }}
          >
            Let's Connect
          </a>
        </div>

        {/* Closing bracket */}
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          color: '#06b6d4',
          fontSize: '1rem',
          marginTop: '1.5rem',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.7s ease forwards',
        }}>&#125;</div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '4rem',
          flexWrap: 'wrap',
          opacity: 0,
          animation: 'slideInLeft 0.8s 0.9s ease forwards',
        }}>
          {[
            { num: '3.5+', label: 'Years Experience' },
            { num: '10+', label: 'Projects Shipped' },
            { num: '3', label: 'IEEE Publications' },
            { num: '100%', label: 'Remote Ready' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '2rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>{num}</div>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.7rem',
                color: '#8888aa',
                letterSpacing: '0.1em',
                marginTop: '4px',
              }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Social links */}
        <div style={{
          position: 'fixed',
          left: '1.5rem',
          bottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          zIndex: 100,
        }} className="hidden-mobile">
          {[
            { href: 'https://github.com/immanishtiwarii', label: 'GH',
              icon: <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            },
            { href: 'https://www.linkedin.com/in/manish-kumar-tiwari-7a592522b', label: 'LI',
              icon: <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            },
          ].map(({ href, icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: '#8888aa', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#6366f1'}
              onMouseLeave={e => e.currentTarget.style.color = '#8888aa'}
            >{icon}</a>
          ))}
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, #6366f1, transparent)' }} />
        </div>

        {/* Email right */}
        <div style={{
          position: 'fixed',
          right: '1.5rem',
          bottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          zIndex: 100,
        }} className="hidden-mobile">
          <a href="mailto:manishkv2000@gmail.com"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.7rem',
              color: '#8888aa',
              textDecoration: 'none',
              letterSpacing: '0.1em',
              writingMode: 'vertical-rl',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#6366f1'}
            onMouseLeave={e => e.currentTarget.style.color = '#8888aa'}
          >manishkv2000@gmail.com</a>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, #6366f1, transparent)' }} />
        </div>

      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        opacity: 0,
        animation: 'fadeIn 1s 1.5s ease forwards',
      }}>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.6rem',
          color: '#8888aa',
          letterSpacing: '0.2em',
        }}>SCROLL</span>
        <div style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, #6366f1, transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (min-width:768px){.hidden-mobile{display:flex!important}}
        @media (max-width:767px){.hidden-mobile{display:none!important}}
      `}</style>
    </section>
  )
}
