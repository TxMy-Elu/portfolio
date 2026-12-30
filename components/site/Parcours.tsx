import { education, experiences } from '@/lib/content'

export default function Parcours() {
  return (
    <section id="parcours" className="wrap chapter">
      <h2>Parcours</h2>
      <div>
        <ol className="path">
          {experiences.map((e) => (
            <li key={e.id} className={e.current ? 'is-current' : undefined}>
              <p className="text-soft tabular-nums">{e.period}</p>
              <div>
                <h3 className="text-2xl">{e.role}</h3>
                <p className="mt-1 font-medium">{e.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-soft marker:text-accent">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-16 text-3xl">Formation</h3>
        <ol className="path mt-7">
          {education.map((f) => (
            <li key={f.title} className={f.current ? 'is-current' : undefined}>
              <p className="text-soft tabular-nums">{f.period}</p>
              <div>
                <h4 className="text-xl font-semibold leading-snug">{f.title}</h4>
                <p className="text-soft">{f.school}{f.current ? ', en cours' : null}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
