export default function Footer() {
  return (
    <footer style={{
      padding: '2rem',
      borderTop: '1px solid rgba(99,102,241,0.1)',
      textAlign: 'center',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.7rem',
        color: '#4a4a6a',
        lineHeight: 2,
      }}>
        <div>
          Designed & Built by{' '}
          <span style={{ color: '#6366f1' }}>Manish Kr. Tiwari</span>
        </div>
        <div style={{ color: '#2a2a3a', marginTop: '4px' }}>
          React · Next.js · Tailwind CSS · Framer Motion
        </div>
      </div>
    </footer>
  )
}
