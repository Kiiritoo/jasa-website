import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Nexora Studio — Jasa Pembuatan Website Modern',
    template: '%s | Nexora Studio',
  },
  description:
    'Nexora Studio adalah studio digital premium yang menghadirkan website berkualitas tinggi, modern, dan berdampak untuk bisnis Anda. Desain elegan, performa optimal, pengiriman tepat waktu.',
  keywords: [
    'jasa pembuatan website',
    'web developer indonesia',
    'website profesional',
    'desain website modern',
    'next.js developer',
    'nexora studio',
  ],
  authors: [{ name: 'Nexora Studio' }],
  creator: 'Nexora Studio',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://nexorastudio.id',
    siteName: 'Nexora Studio',
    title: 'Nexora Studio — Jasa Pembuatan Website Modern',
    description:
      'Studio digital premium yang menghadirkan website berkualitas tinggi untuk bisnis Anda.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexora Studio — Jasa Pembuatan Website Modern',
    description:
      'Studio digital premium yang menghadirkan website berkualitas tinggi untuk bisnis Anda.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${syne.variable}`}
      style={{ fontFamily: 'var(--font-inter, Inter, sans-serif)' }}
    >
      <body>{children}</body>
    </html>
  )
}
