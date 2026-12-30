import type { MetadataRoute } from 'next'
import { profile, seo } from '@/lib/content'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} · Portfolio`,
    short_name: profile.name,
    description: seo.description,
    start_url: '/',
    display: 'standalone',
    lang: 'fr',
    background_color: '#0a1230',
    theme_color: '#0a1230',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
