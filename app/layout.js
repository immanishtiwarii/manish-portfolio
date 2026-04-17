import './globals.css'

export const metadata = {
  title: 'Manish Kr. Tiwari — Senior Software Engineer',
  description: 'Senior Frontend / Full-Stack Developer specializing in React, Next.js, and scalable web applications.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet" />
      </head>
      <body className="noise-bg">{children}</body>
    </html>
  )
}
