import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EchoJar Diary - Let Your Voice Flow, Let Your Happiness Be Kept',
  description: 'A gentle and intelligent voice-first diary app. Make journaling as natural as breathing with AI-powered transcription and automatic happiness detection.',
  keywords: 'diary, voice journal, AI transcription, accessibility, VoiceOver, ADHD, elderly friendly',
  authors: [{ name: 'EchoJar Team' }],
  creator: 'EchoJar Team',
  publisher: 'EchoJar Team',
  openGraph: {
    title: 'EchoJar Diary - Voice-First Journaling App',
    description: 'Let your voice flow, let your happiness be kept. AI-powered diary app with accessibility at its core.',
    url: 'https://echojardiary.com',
    siteName: 'EchoJar Diary',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EchoJar Diary - Voice-First Journaling App',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EchoJar Diary - Voice-First Journaling App',
    description: 'Let your voice flow, let your happiness be kept. AI-powered diary app with accessibility at its core.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}