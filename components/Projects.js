'use client'
import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    id: '01',
    name: 'KittySu — Event Management Platform',
    desc: 'Scalable event management platform with Next.js public website and React.js CMS, featuring analytics dashboards, React Query data management, and SSR optimization for peak performance.',
    tech: ['Next.js', 'React.js', 'React Query', 'REST APIs', 'CMS'],
    link: '#',
    type: 'Professional',
    color: '#6366f1',
    metrics: [
      { val: 'SSR', label: 'Architecture' },
      { val: '∞', label: 'Scalability' },
      { val: 'Real-time', label: 'Analytics' },
    ],
  },
  {
    id: '02',
    name: 'DR. B. Lal Clinical Lab Booking System',
    desc: 'Full-featured clinic laboratory booking platform with Google Maps API integration for location-based services, LIMS API connectivity, and secure payment systems improving efficiency by 30%.',
    tech: ['Next.js', 'React.js', 'Google Maps API', 'LIMS API', 'Payment Gateway'],
    link: '#',
    type: 'Professional',
    color: '#a855f7',
    metrics: [
      { val: '+30%', label: 'Efficiency' },
      { val: 'Live', label: 'Location Track' },
      { val: 'Secure', label: 'Payments' },
    ],
  },
  {
    id: '03',
    name: 'The Lalit London — Digital Platform',
    desc: 'End-to-end luxury hotel digital experience platform built from scratch. Covers hotel room bookings, restaurant reservations, and event experiences with brand-consistent luxury UI.',
    tech: ['Next.js', 'React.js', 'REST APIs', 'Third-party Booking APIs'],
    link: '#',
    type: 'Professional',
    color: '#06b6d4',
    metrics: [
      { val: 'Luxury', label: 'UI/UX' },
      { val: '3', label: 'APIs Integrated' },
      { val: 'SEO', label: 'Optimized' },
    ],
  },
  {
    id: '04',
    name: 'JustPress — International Admission Portal',
    desc: 'Dynamic international admission portal for global students applying to Indian universities. Features GraphQL, WebSocket real-time communication, role-based access, and 70% reduction in manual work.',
    tech: ['React.js', 'Next.js', 'GraphQL', 'WebSocket'],
    link: '#',
    type: 'Freelance',
    color: '#f59e0b',
    metrics: [
      { val: '-70%', label: 'Manual Work' },
      { val: 'Real-time', label: 'WebSocket' },
      { val: 'RBAC', label: 'Access Control' },
    ],
  },
  {
    id: '05',
    name: 'Combonation — E-Commerce with Combos',
    desc: 'Next.js e-commerce platform with custom CMS, "Build Your Combo" feature with dynamic pricing, and omnichannel inventory management across Pan-India stores.',
    tech: ['Next.js', 'React.js', 'Redux'],
    link: '#',
    type: 'Professional',
    color: '#10b981',
    metrics: [
      { val: 'Pan-India', label: 'Coverage' },
      { val: 'Dynamic', label: 'Pricing' },
      { val: 'Custom', label: 'CMS' },
    ],
  },
]

function ProjectCard({ project, index, visible }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#15151f' : '#12121c',
        border: `1px solid ${hovered ? project.color + '40' : 'rgba(99,102,241,0.1)'}`,
        borderRadius: '12px',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: visible ? (hovered ? 'translateY(-6px)' : 'none') : 'translateY(40px)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${index * 0.1}s`,
        boxShadow: hovered ? `0 20px 60px ${project.color}15` : 'none',
      }}
    >
      {/* Top glow on hover */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '1px',
        background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      {/* ID and type */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.7rem',
          color: project.color,
          letterSpacing: '0.2em',
        }}>{project.id}</span>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.6rem',
          padding: '3px 10px',
          border: `1px solid ${project.color}40`,
          borderRadius: '3px',
          color: project.color,
        }}>{project.type}</span>
      </div>

      {/* Name */}
      <h3 style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 700,
        fontSize: '1.05rem',
        marginBottom: '0.8rem',
        color: '#e2e2f0',
        lineHeight: 1.3,
      }}>{project.name}</h3>

      {/* Description */}
      <p style={{
        color: '#8888aa',
        fontSize: '0.85rem',
        lineHeight: 1.7,
        marginBottom: '1.5rem',
      }}>{project.desc}</p>

      {/* Metrics */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '1.5rem',
        padding: '0.8rem',
        background: `${project.color}08`,
        borderRadius: '6px',
        border: `1px solid ${project.color}15`,
      }}>
        {project.metrics.map(({ val, label }) => (
          <div key={label} style={{ textAlign: 'center', flex: 1 }}>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: '0.9rem',
              color: project.color,
            }}>{val}</div>
            <div style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.6rem',
              color: '#8888aa',
              marginTop: '2px',
            }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tech */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {project.tech.map(t => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} style={{ padding: '8rem 2rem', position: 'relative' }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute',
        top: '20%', right: '-10%',
        width: '400px', height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          marginBottom: '1rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">02. projects</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(99,102,241,0.4), transparent)' }} />
        </div>

        <div style={{
          marginBottom: '3rem',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.1s ease',
        }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 800,
          }}>
            Things I've <span className="gradient-text">Built</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} visible={visible} />
          ))}
        </div>

        {/* Freelance projects note */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem 2rem',
          border: '1px solid rgba(6,182,212,0.2)',
          borderRadius: '8px',
          background: 'rgba(6,182,212,0.05)',
          display: 'flex',
          gap: '1rem',
          alignItems: 'center',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.6s ease',
        }}>
          <span style={{ fontSize: '1.5rem' }}>🔬</span>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.3rem' }}>
              Research Publications
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#8888aa' }}>
              3 published papers — IEEE (Oral Severity Detection ML), Health Sciences Report (Cardiovascular Disease Prediction), and ResearchGate (Stock Market ML Analysis)
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
