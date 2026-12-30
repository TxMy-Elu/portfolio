'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/lib/content'

const links = [
  { href: '#projets', label: 'Projets' },
  { href: '#about', label: 'Profil' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#stack', label: 'Compétences' },
  { href: '#contact', label: 'Contact' },
]

/** Section crossing the upper third of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(`#${entry.target.id}`)
      },
      { rootMargin: '-34% 0px -65% 0px' },
    )
    for (const id of ['top', ...links.map((l) => l.href.slice(1))]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return current
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const current = useCurrentSection()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    // The menu does not exist on wide screens: close it when a tablet is turned
    const wide = matchMedia('(min-width: 48rem)')
    const onWide = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-page">
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Navigation principale">
        <a
          href="#top"
          className="whitespace-nowrap py-3 text-xl font-bold tracking-[-0.015em]"
          onClick={() => setOpen(false)}
        >
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={current === l.href ? 'location' : undefined}
                className="block py-3 font-medium decoration-accent decoration-2 underline-offset-8 hover:text-accent aria-[current]:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex min-h-12 items-center gap-2 font-semibold md:hidden"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          {open ? 'Fermer' : 'Menu'}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-page md:hidden">
          <ul className="wrap pt-6">
            {[...links, { href: '/cv', label: 'Mon CV' }].map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-4xl font-bold tracking-[-0.015em]">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  )
}
