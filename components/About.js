'use client'
import { useEffect, useRef, useState } from 'react'

export default function About() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} style={{ padding: '8rem 2rem', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section header */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          marginBottom: '4rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">00. about me</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(99,102,241,0.4), transparent)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

          {/* Text */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateX(-40px)',
            transition: 'all 0.8s 0.2s ease',
          }}>
            <h2 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}>
              Building digital{' '}
              <span className="gradient-text">experiences</span>
              {' '}that matter.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                `I'm a Senior Software Engineer at Wikreate Worldwide, where I lead frontend architecture for enterprise-scale applications. With 3.5+ years of hands-on experience, I specialize in crafting performant React & Next.js applications with exceptional user experiences.`,
                `My approach goes beyond writing code — I think deeply about architecture, scalability, and the intersection of design and engineering. I've shipped production systems for healthcare platforms, luxury hospitality brands, and large-scale event management systems.`,
                `When I'm not architecting UIs, I'm publishing research in IEEE and health sciences journals, exploring ML applications in healthcare and finance.`,
              ].map((para, i) => (
                <p key={i} style={{
                  color: '#8888aa',
                  lineHeight: 1.8,
                  fontSize: '0.95rem',
                }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Current role badge */}
            <div style={{
              marginTop: '2rem',
              padding: '1rem 1.5rem',
              border: '1px solid rgba(99,102,241,0.2)',
              borderRadius: '8px',
              background: 'rgba(99,102,241,0.05)',
              display: 'inline-flex',
              gap: '1rem',
              alignItems: 'center',
            }}>
              <div className="status-dot" />
              <div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.9rem' }}>
                  Senior Frontend Developer
                </div>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.7rem',
                  color: '#8888aa',
                  marginTop: '2px',
                }}>
                  Wikreate Worldwide · July 2023 – Present
                </div>
              </div>
            </div>
          </div>

          {/* Visual card */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateX(40px)',
            transition: 'all 0.8s 0.4s ease',
          }}>
            <div className="card-glow" style={{
              background: '#12121c',
              borderRadius: '16px',
              border: '1px solid rgba(99,102,241,0.15)',
              padding: '2rem',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Corner decorations */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '80px', height: '80px',
                borderTop: '2px solid rgba(99,102,241,0.4)',
                borderRight: '2px solid rgba(99,102,241,0.4)',
                borderRadius: '0 16px 0 0',
              }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0,
                width: '80px', height: '80px',
                borderBottom: '2px solid rgba(168,85,247,0.4)',
                borderLeft: '2px solid rgba(168,85,247,0.4)',
                borderRadius: '0 0 0 16px',
              }} />

              {/* Avatar placeholder */}
              <div style={{
                width: '100px', height: '100px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                fontSize: '2.5rem',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                boxShadow: '0 0 40px rgba(99,102,241,0.4)',
              }}>M</div>

              <h3 style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: '1.4rem',
                marginBottom: '0.3rem',
              }}>Manish Kr. Tiwari</h3>
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.75rem',
                color: '#6366f1',
                marginBottom: '1.5rem',
              }}>Senior Software Engineer</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[
                  { icon: '📍', label: 'Noida, India (Garhwa, Jharkhand)' },
                  { icon: '📧', label: 'manishkv2000@gmail.com' },
                  { icon: '📱', label: '+91 7004123644' },
                  { icon: '🎓', label: 'B.Tech, Electrical Engg. (CGPA: 8.41)' },
                  { icon: '📰', label: '3 Research Publications (IEEE & more)' },
                ].map(({ icon, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{ fontSize: '1rem' }}>{icon}</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.72rem',
                      color: '#8888aa',
                    }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Download CV button */}
              <a href="#" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                marginTop: '1.5rem',
                padding: '10px',
                border: '1px solid rgba(99,102,241,0.3)',
                borderRadius: '8px',
                color: '#6366f1',
                textDecoration: 'none',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 600,
                fontSize: '0.8rem',
                transition: 'all 0.2s',
                background: 'rgba(99,102,241,0.05)',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.05)'}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
