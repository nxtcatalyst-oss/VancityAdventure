import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans, Permanent_Marker } from 'next/font/google'
import './globals.css'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import BackToTop from '@/components/layout/BackToTop'
import CookieBanner from '@/components/layout/CookieBanner'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const permanentMarker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-permanent-marker',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vancityadventure.ca'),
  title: {
    default: 'Vancity Adventure | Overlanding Canada & USA',
    template: '%s | Vancity Adventure',
  },
  description:
    'Father-son overlanding adventures across Canada, the USA, and beyond. Real trails, real gear, real stories from Daryl, Cayden, and Tosha.',
  openGraph: {
    siteName: 'Vancity Adventure',
    type: 'website',
    locale: 'en_CA',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@vancityadventur',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} ${permanentMarker.variable}`}
    >
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  )
}
