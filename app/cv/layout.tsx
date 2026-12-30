import type { Metadata } from 'next'
import { profile } from '@/lib/content'

const title = `CV · ${profile.name}`
const description = `CV de ${profile.name} : expérience chez Batigère, formation CESI (CDA, MAALSI), compétences et projets. Téléchargeable en PDF.`
// Next replaces the whole openGraph object of the parent, so the share image has to be given again
const images = [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: `${profile.name}, en personnage 3D devant Metz la nuit` }]

export const metadata: Metadata = {
  title: 'CV, assistant chef de projet informatique',
  description,
  alternates: { canonical: '/cv' },
  openGraph: { type: 'profile', url: '/cv', siteName: profile.name, locale: 'fr_FR', title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children
}
