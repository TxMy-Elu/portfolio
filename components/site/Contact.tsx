import { profile } from '@/lib/content'
import CopyEmail from './CopyEmail'
import ExternalLink from './ExternalLink'

const pages = [
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'GitHub', href: profile.links.github },
]

export default function Contact() {
  return (
    <>
      <section id="contact" className="wrap chapter">
        <h2>Contact</h2>
        <div>
          <p className="text-xl">Une question, un projet, une envie d’échanger&nbsp;?</p>
          <a
            href={`mailto:${profile.email}`}
            translate="no"
            className="link mt-2 inline-block max-w-full whitespace-nowrap py-2 text-[clamp(min(1.625rem,8.1vw),4.6vw,3.75rem)] font-bold leading-tight tracking-[-0.02em]"
          >
            {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <CopyEmail email={profile.email} />
            {pages.map((s) => (
              <ExternalLink key={s.label} href={s.href}>{s.label}</ExternalLink>
            ))}
            <a href="/cv" className="link inline-flex min-h-11 items-center font-semibold text-accent">Mon CV</a>
          </div>
        </div>
      </section>
      <footer className="wrap mt-24 flex flex-wrap items-end justify-between gap-6 pb-10 text-base text-soft">
        <p className="max-w-[52ch]">«&nbsp;{profile.quote}&nbsp;»</p>
        <p className="flex flex-wrap items-center gap-x-6">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
            Plan de Metz : © OpenStreetMap<span className="sr-only"> (nouvel onglet)</span>
          </a>
          <a href="#top" className="link inline-flex min-h-11 items-center">Haut de page</a>
        </p>
      </footer>
    </>
  )
}
