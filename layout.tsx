import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Hamna Shahid — MERN Stack Developer & AI Automation',
  description:
    'Portfolio of Hamna Shahid, a Computer Science student and MERN stack developer building full-stack web applications and n8n AI automation workflows with MongoDB, Express, React, and Node.js.',
  generator: 'v0.app',
  keywords: [
    'Hamna Shahid',
    'MERN Stack Developer',
    'AI Automation',
    'n8n',
    'React Developer',
    'Node.js',
    'MongoDB',
    'Computer Science',
  ],
  authors: [{ name: 'Hamna Shahid' }],
  openGraph: {
    title: 'Hamna Shahid — MERN Stack Developer & AI Automation',
    description:
      'Building full-stack web applications and intelligent n8n automation workflows.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
