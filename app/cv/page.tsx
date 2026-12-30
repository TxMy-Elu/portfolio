'use client'

import { education, experiences, featuredProject, profile, projects, skills } from '@/lib/content'

const contact = [
  { label: profile.email, href: `mailto:${profile.email}` },
  ...Object.values(profile.links).map((href) => ({ label: href.replace(/^https:\/\/(www\.)?/, ''), href })),
]

const cvProjects = [
  { name: featuredProject.name, desc: featuredProject.tagline, stack: featuredProject.stack.slice(0, 3).join(', ') },
  ...projects.slice(0, 3).map((p) => ({ name: p.name, desc: p.tagline, stack: p.stack.join(', ') })),
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-[1fr_4fr]">
      <h2 className="cv-h2">{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export default function CVPage() {
  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-50 bg-page">
        <div className="wrap flex h-20 items-center justify-between gap-5">
          <a href="/" className="link py-3 font-semibold">Retour au portfolio</a>
          <button type="button" onClick={() => window.print()} className="btn">
            Enregistrer en PDF
          </button>
        </div>
      </header>

      <main className="cv-wrap flex min-h-screen justify-center bg-[#d5dcf0] px-3 pb-14 pt-28 text-[#10183a]">
        <div className="cv-sheet w-full max-w-[850px] bg-white p-6 sm:p-14">
          <header>
            <h1 className="cv-h1">{profile.name}</h1>
            <p className="mt-1 font-semibold">{profile.role}, en alternance chez Batigère</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-5">
              <span>{profile.location}</span>
              {contact.map((c) => (
                <a key={c.href} href={c.href} className="underline underline-offset-2">{c.label}</a>
              ))}
            </p>
          </header>

          <Section title="Expérience">
            <ol className="space-y-4">
              {experiences.map((e) => (
                <li key={e.id}>
                  <h3 className="cv-h3">{e.role}</h3>
                  <p className="cv-soft">{e.org}, {e.period.charAt(0).toLowerCase() + e.period.slice(1)}</p>
                  <ul className="mt-1 list-disc pl-5">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Formation">
            <ul className="space-y-1.5">
              {education.map((f) => (
                <li key={f.title}>
                  <strong>{f.title}</strong> <span className="cv-soft">{f.school}, {f.period}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Compétences">
            <ul className="space-y-1">
              {skills.map(({ domain, items }) => (
                <li key={domain}>
                  <strong>{domain}&nbsp;:</strong> {items.join(', ')}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Projets">
            <ul className="space-y-1">
              {cvProjects.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}&nbsp;:</strong> {p.desc} <span className="cv-soft">({p.stack})</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>

      <style jsx global>{`
        .cv-sheet { font-size: 1.0625rem; line-height: 1.5; }
        .cv-h1 { font-size: 2.75rem; line-height: 1; }
        .cv-h2 { font-size: 1.0625rem; line-height: 1.5; letter-spacing: 0; color: #1b3a94; }
        .cv-h3 { font-size: 1.0625rem; line-height: 1.5; letter-spacing: 0; }
        .cv-soft { color: #474d63; }
        @media screen and (pointer: coarse) {
          .cv-sheet a { display: inline-flex; min-height: 2.75rem; align-items: center; }
        }
        @page { size: A4; margin: 13mm; }
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
          .cv-wrap { display: block; padding: 0; background: white; min-height: 0; }
          .cv-sheet { max-width: none; padding: 0; font-size: 10.5pt; line-height: 1.4; }
          .cv-sheet section { grid-template-columns: 1fr 4fr; }
          .cv-h1 { font-size: 24pt; }
          .cv-h2, .cv-h3 { font-size: 10.5pt; line-height: 1.4; }
        }
      `}</style>
    </>
  )
}
