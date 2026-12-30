import type { Metadata, Viewport } from 'next'
import { Gabarito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { profile, seo, siteUrl } from '@/lib/content'
import './globals.css'

const gabarito = Gabarito({ subsets: ['latin'], variable: '--font-gabarito', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s · ${profile.name}` },
  description: seo.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    'Tom Doguet',
    'portfolio',
    'chef de projet informatique',
    'assistant chef de projet',
    'concepteur développeur d’applications',
    'MAALSI',
    'CESI',
    'Batigère',
    'alternance',
    'Metz',
    'React',
    'Spring Boot',
    'PL/SQL',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title: `${profile.name} · ${seo.tagline}`,
    description: seo.description,
    locale: 'fr_FR',
    firstName: 'Tom',
    lastName: 'Doguet',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} · ${seo.tagline}`,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  formatDetection: { email: false, telephone: false, address: false },
}

export const viewport: Viewport = {
  themeColor: '#0a1230',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={gabarito.variable}>
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
