'use client'
import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    title: 'Languages',
    icon: '⚡',
    color: '#6366f1',
    skills: [
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'TypeScript', level: 85 },
      { name: 'HTML5', level: 98 },
      { name: 'CSS3', level: 95 },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    color: '#a855f7',
    skills: [
      { name: 'React.js', level: 96 },
      { name: 'Next.js', level: 93 },
      { name: 'Redux', level: 88 },
      { name: 'React Query', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Strapi', level: 80 },
    ],
  },
  {
    title: 'Backend & Database',
    icon: '🔧',
    color: '#06b6d4',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 78 },
      { name: 'REST APIs', level: 92 },
      { name: 'MongoDB', level: 75 },
      { name: 'GraphQL', level: 72 },
      { name: 'WebSocket', level: 70 },
    ],
  },
  {
    title: 'Tools & Deployment',
    icon: '🚀',
    color: '#f59e0b',
    skills: [
      { name: 'Git & GitHub', level: 93 },
      { name: 'Vercel / Netlify', level: 90 },
      { name: 'AWS Amplify', level: 75 },
      { name: 'Postman', level: 88 },
      { name: 'VS Code', level: 95 },
    ],
  },
]

const techStack = [
  'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Redux', 'React Query',
  'Node.js', 'Express.js', 'MongoDB', 'GraphQL', 'WebSocket', 'REST APIs',
  'Tailwind CSS', 'HTML5', 'CSS3', 'Strapi', 'Git', 'GitHub', 'Vercel',
  'Netlify', 'AWS Amplify', 'Postman', 'SSR', 'SEO Optimization',
]

function SkillBar({ name, level, color, visible, delay }) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setAnimated(true), delay)
      return () => clearTimeout(t)
    }
  }, [visible, delay])

  return (
    <div style={{ marginBottom: '0.8rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.72rem',
          color: '#8888aa',
        }}>{name}</span>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.7rem',
          color: color,
        }}>{animated ? level : 0}%</span>
      </div>
      <div style={{
        height: '2px',
        background: 'rgba(99,102,241,0.1)',
        borderRadius: '1px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${animated ? level : 0}%`,
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
          borderRadius: '1px',
          transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  )
}

export default function Skills() {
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
    <section id="skills" ref={sectionRef} style={{ padding: '8rem 2rem', position: 'relative' }}>
      {/* BG */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.04) 0%, transparent 60%)',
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
          <span className="section-label">03. skills</span>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(99,102,241,0.4), transparent)' }} />
        </div>

        <h2 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          fontWeight: 800,
          marginBottom: '3rem',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.1s ease',
        }}>
          Tech <span className="gradient-text">Arsenal</span>
        </h2>

        {/* Skill category cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
          marginBottom: '4rem',
        }}>
          {skillCategories.map((cat, ci) => (
            <div key={cat.title} style={{
              background: '#12121c',
              border: `1px solid rgba(99,102,241,0.1)`,
              borderRadius: '12px',
              padding: '1.5rem',
              opacity: visible ? 1 : 0,
              transform: visible ? 'none' : 'translateY(40px)',
              transition: `all 0.8s ${ci * 0.1 + 0.2}s ease`,
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Top accent */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '2px',
                background: `linear-gradient(90deg, ${cat.color}, transparent)`,
              }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.4rem' }}>{cat.icon}</span>
                <h3 style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: cat.color,
                }}>{cat.title}</h3>
              </div>

              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  visible={visible}
                  delay={ci * 100 + si * 80}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tech cloud */}
        <div style={{
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s 0.6s ease',
        }}>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.7rem',
            color: '#4a4a6a',
            letterSpacing: '0.2em',
            marginBottom: '1.5rem',
            textTransform: 'uppercase',
          }}>// complete tech stack</div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className="tech-badge"
                style={{
                  animationDelay: `${i * 0.05}s`,
                  cursor: 'default',
                }}
              >{tech}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
