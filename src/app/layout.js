import './globals.css'
import { Space_Grotesk, JetBrains_Mono, Syne } from 'next/font/google'
import NetworkBackground from './components/NetworkBackground'
import VisitorTracker from './components/VisitorTracker'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://nextjs-portfolio.example.com'),
  title: {
    default: 'Imani Kirenga | Software Developer',
    template: '%s | Imani Kirenga',
  },
  description: 'Software Developer & Digital Solutions Expert based in Tanzania.',
  icons: {
    icon: '/images/favicon.png',
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Imani Kirenga | Software Developer',
    description: 'Software Developer & Digital Solutions Expert based in Tanzania.',
    url: 'https://nextjs-portfolio.example.com/',
    siteName: 'Imani Kirenga',
    images: [
      {
        url: 'https://nextjs-portfolio.example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Portfolio preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Imani Kirenga | Software Developer',
    description: 'Software Developer & Digital Solutions Expert based in Tanzania.',
    images: ['https://nextjs-portfolio.example.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${syne.variable} font-sans relative isolate overflow-x-hidden bg-[#0a192f]`}>
        <NetworkBackground />
        <VisitorTracker />
        {children}
      </body>
    </html>
  )
}
