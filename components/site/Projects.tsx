import { featuredProject, projects } from '@/lib/content'
import ExternalLink from './ExternalLink'
import MatchRelief from './MatchRelief'

function Matchday() {
  const { name, tagline, story, stack, repo } = featuredProject
  return (
    <article>
      <MatchRelief>
        <h3 className="whitespace-nowrap text-[clamp(min(3.25rem,14.5vw),8.2vw,7.75rem)] leading-[0.9] tracking-[-0.035em]" translate="no">{name}</h3>
        <p className="mt-5 max-w-[24ch] text-xl leading-snug lg:mt-7">{tagline}</p>
      </MatchRelief>
      <div className="wrap mt-10 lg:mt-14">
        <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
          {story.map((step) => (
            <div key={step.title}>
              <h4 className="text-xl font-semibold">{step.title}</h4>
              <p className="mt-2 text-soft">{step.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
          <ExternalLink href={repo}>Voir le code de {name}</ExternalLink>
          <span className="text-soft">Fait avec {stack.join(', ')}.</span>
        </p>
      </div>
    </article>
  )
}

function Wisikard() {
  const { name, tagline, description, stack, live } = projects[0]
  return (
    <article className="wrap mt-20 lg:mt-28">
      <div className="card grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-12 lg:p-12">
        <div>
          <h3 className="text-[clamp(2.25rem,4.4vw,4rem)]" translate="no">{name}</h3>
          <p className="mt-3 text-xl leading-snug">{tagline}</p>
        </div>
        <div>
          <p className="max-w-[60ch] text-soft">{description}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
            <ExternalLink href={live}>Visiter {new URL(live).hostname}</ExternalLink>
            <span className="text-soft">Fait avec {stack.join(' et ')}.</span>
          </p>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-titre">
      <h2 id="projets-titre" className="sr-only">Projets</h2>
      <Matchday />
      <Wisikard />
    </section>
  )
}
