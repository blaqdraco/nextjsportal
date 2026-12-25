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
  metadataBase: new URL('https://imanikirenga.online'),
  title: {
    default: 'Imani Kirenga | Software Engineer',
    template: '%s | Imani Kirenga',
  },
  description: 'Software engineer in Tanzania building web applications, APIs and management information systems. MSc student in Cybersecurity and Digital Forensics.',
  icons: {
    icon: '/images/favicon.png',
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Imani Kirenga | Software Engineer',
    description: 'Software engineer in Tanzania building web applications, APIs and management information systems. MSc student in Cybersecurity and Digital Forensics.',
    url: 'https://imanikirenga.online/',
    siteName: 'Imani Kirenga',
    images: [
      {
        url: 'https://imanikirenga.online/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Imani Lameck Kirenga, Software Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Imani Kirenga | Software Engineer',
    description: 'Software engineer in Tanzania building web applications, APIs and management information systems. MSc student in Cybersecurity and Digital Forensics.',
    images: ['https://imanikirenga.online/og-image.png'],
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
