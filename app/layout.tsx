import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cedarsecurity.ca'),
  title: {
    default: 'Cedar Security Inc.',
    template: '%s | Cedar Security Inc.',
  },
  description:
    'Professional, reliable, and culturally grounded security services throughout British Columbia.',
  openGraph: {
    title: 'Cedar Security Inc.',
    description:
      'Professional, reliable, and culturally grounded security services throughout British Columbia.',
    url: 'https://www.cedarsecurity.ca',
    siteName: 'Cedar Security Inc.',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Cedar Security Inc. social sharing image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cedar Security Inc.',
    description:
      'Professional, reliable, and culturally grounded security services throughout British Columbia.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}