import React from 'react'
import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif, Pixelify_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { person, personJsonLd, SITE } from '@/lib/data/shared'

const pixel = Pixelify_Sans({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-pixelify' })
const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument'
})

const DESCRIPTION =
  'Francis Victa is a Toronto-area software developer, AWS certified, who builds AI agents and automation: a 24/7 agent with her own pixel village, a sermon-to-podcast pipeline and a local GPU art studio.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Francis Victa | Software Developer, AWS Certified, AI Agents & Automation',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  authors: [{ name: person.name, url: SITE }],
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'Francis Victa',
    title: 'Francis Victa | Software Developer, AWS Certified, AI Agents & Automation',
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: "Francis Victa's pixel-art studio" }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Francis Victa | Software Developer, AWS Certified',
    description: DESCRIPTION,
    images: ['/og.png']
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
    apple: '/apple-touch-icon.png'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${geistMono.variable} ${instrument.variable} ${pixel.variable}`}>
      <body className="font-sans antialiased">
        {person.sameAs.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
