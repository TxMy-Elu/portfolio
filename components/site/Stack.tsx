import { skills } from '@/lib/content'

export default function Stack() {
  const [pilotage, ...code] = skills
  return (
    <section id="stack" className="wrap chapter">
      <h2>Compétences</h2>
      <div className="grid gap-5 md:grid-cols-[1fr_1.6fr]">
        <div className="card">
          <h3 className="text-2xl">Pour piloter</h3>
          <ul className="mt-4 space-y-2 text-soft">
            {pilotage.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3 className="text-2xl">Pour coder</h3>
          <dl className="mt-4 space-y-4">
            {code.map(({ domain, items }) => (
              <div key={domain}>
                <dt className="font-semibold">{domain}</dt>
                <dd className="text-soft">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
