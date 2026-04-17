'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSend = () => {
    if (!formState.name || !formState.email || !formState.message) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
      setFormState({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" ref={sectionRef} style={{ padding: '8rem 2rem 6rem', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        bottom: '20%', right: '10%',
        width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          marginBottom: '1rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">04. contact</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(99,102,241,0.4), transparent)' }} />
        </div>

        <div style={{
          maxWidth: '700px',
          marginBottom: '3rem',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.1s ease',
        }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            Let's <span className="gradient-text">Build</span> Something Great
          </h2>
          <p style={{ color: '#8888aa', lineHeight: 1.8, fontSize: '0.95rem' }}>
            Whether you have an opportunity, project, or just want to say hello — my inbox is open. 
            I'm currently{' '}
            <span style={{ color: '#22c55e' }}>open to new opportunities</span>.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.2s ease',
        }}>

          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { icon: '📧', label: 'Email', value: 'manishkv2000@gmail.com', href: 'mailto:manishkv2000@gmail.com' },
              { icon: '📱', label: 'Phone', value: '+91 7004123644', href: 'tel:+917004123644' },
              { icon: '💼', label: 'LinkedIn', value: 'manish-kumar-tiwari-7a592522b', href: 'https://www.linkedin.com/in/manish-kumar-tiwari-7a592522b' },
              { icon: '🐙', label: 'GitHub', value: 'immanishtiwarii', href: 'https://github.com/immanishtiwarii' },
              { icon: '📍', label: 'Location', value: 'Noida, India', href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: '44px', height: '44px',
                  background: 'rgba(99,102,241,0.1)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem',
                  flexShrink: 0,
                }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', color: '#6366f1', letterSpacing: '0.1em', marginBottom: '3px' }}>{label}</div>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      style={{ color: '#e2e2f0', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#6366f1'}
                      onMouseLeave={e => e.currentTarget.style.color = '#e2e2f0'}
                    >{value}</a>
                  ) : (
                    <span style={{ color: '#e2e2f0', fontSize: '0.85rem', fontFamily: 'Syne, sans-serif' }}>{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div style={{
                padding: '3rem',
                textAlign: 'center',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: '12px',
                background: 'rgba(34,197,94,0.05)',
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '0.5rem' }}>Message Sent!</h3>
                <p style={{ color: '#8888aa', fontSize: '0.9rem' }}>Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setSent(false)} style={{
                  marginTop: '1.5rem',
                  padding: '8px 20px',
                  border: '1px solid rgba(99,102,241,0.3)',
                  borderRadius: '4px',
                  background: 'transparent',
                  color: '#6366f1',
                  cursor: 'pointer',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.75rem',
                }}>Send Another</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                  { key: 'email', label: 'Your Email', type: 'email', placeholder: 'john@example.com' },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label style={{
                      display: 'block',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.65rem',
                      color: '#6366f1',
                      letterSpacing: '0.1em',
                      marginBottom: '6px',
                    }}>{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={formState[key]}
                      onChange={e => setFormState(f => ({ ...f, [key]: e.target.value }))}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: '#0d0d14',
                        border: '1px solid rgba(99,102,241,0.2)',
                        borderRadius: '6px',
                        color: '#e2e2f0',
                        fontFamily: 'Syne, sans-serif',
                        fontSize: '0.9rem',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={e => e.target.style.borderColor = '#6366f1'}
                      onBlur={e => e.target.style.borderColor = 'rgba(99,102,241,0.2)'}
                    />
                  </div>
                ))}

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.65rem',
                    color: '#6366f1',
                    letterSpacing: '0.1em',
                    marginBottom: '6px',
                  }}>Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={formState.message}
                    onChange={e => setFormState(f => ({ ...f, message: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      background: '#0d0d14',
                      border: '1px solid rgba(99,102,241,0.2)',
                      borderRadius: '6px',
                      color: '#e2e2f0',
                      fontFamily: 'Syne, sans-serif',
                      fontSize: '0.9rem',
                      outline: 'none',
                      resize: 'vertical',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = '#6366f1'}
                    onBlur={e => e.target.style.borderColor = 'rgba(99,102,241,0.2)'}
                  />
                </div>

                <button
                  onClick={handleSend}
                  disabled={sending}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '14px',
                    background: sending ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1, #a855f7)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: sending ? 'not-allowed' : 'pointer',
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    transition: 'all 0.3s',
                    boxShadow: '0 0 20px rgba(99,102,241,0.3)',
                  }}
                  onMouseEnter={e => { if (!sending) e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {sending ? (
                    <>
                      <div style={{
                        width: '16px', height: '16px',
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTop: '2px solid #fff',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                      }} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}
