'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { predict, teams } from '@/lib/matchday'
import type { createRelief } from '@/lib/relief'

type Relief = Awaited<ReturnType<typeof createRelief>>

const GOALS = [0, 1, 2, 3, 4, 5]
const elo = new Map(teams)
const byName = teams.map(([name]) => name).sort((a, b) => a.localeCompare(b, 'fr'))
const percent = (p: number) => (p * 100).toFixed(1).replace('.', ',')

function TeamSelect({ label, value, other, onChange }: { label: string; value: string; other: string; onChange: (team: string) => void }) {
  return (
    <label className="block text-base text-soft">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block h-12 w-full rounded-xl border border-[#6b7cc0] bg-page px-3 text-lg font-medium text-ink"
      >
        {byName.map((name) => (
          <option key={name} value={name} disabled={name === other}>{name}</option>
        ))}
      </select>
    </label>
  )
}

/** Playable extract of matchday-ai: same ratings and formulas, computed in the browser and shown in 3D. */
export default function MatchRelief({ children }: { children: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const [relief, setRelief] = useState<Relief | null>(null)
  const [seen, setSeen] = useState(false)
  const [failed, setFailed] = useState(false)
  const [home, setHome] = useState('France')
  const [away, setAway] = useState('Brésil')

  const result = useMemo(() => predict(elo.get(home)!, elo.get(away)!), [home, away])
  const win = Math.round(result.win * 100)
  const loss = Math.round(result.loss * 100)
  const outcomes = [
    { key: 'win', label: home, value: win, color: 'text-team-a' },
    // Takes the rounding remainder, so the three always add up to 100
    { key: 'draw', label: 'Nul', value: 100 - win - loss, color: 'text-ink' },
    { key: 'loss', label: away, value: loss, color: 'text-team-b' },
  ]

  // three.js is only downloaded when the section gets close to the screen.
  useEffect(() => {
    let gone = false
    let created: Relief | null = null
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      try {
        const { createRelief } = await import('@/lib/relief')
        if (gone) return
        created = await createRelief(canvas.current!, area.current!)
        if (gone) created.destroy()
        else setRelief(created)
      } catch {
        if (!gone) setFailed(true)
      }
    }, { rootMargin: '100px' })
    const inView = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      inView.disconnect()
      setSeen(true)
    }, { threshold: 0.35 })
    near.observe(area.current!)
    inView.observe(area.current!)
    return () => {
      gone = true
      near.disconnect()
      inView.disconnect()
      created?.destroy()
    }
  }, [])

  // The blocks rise once the relief is on screen, then follow the selected match.
  useEffect(() => {
    if (relief && seen) relief.show({ home, away, scores: result.scores, best: result.best.p })
  }, [relief, seen, home, away, result])

  const table = (
    <table className="w-full max-w-2xl table-fixed border-separate border-spacing-1 text-center text-base tabular-nums">
      <caption className="pb-3 text-left text-soft">
        Probabilité de chaque score, en&nbsp;%. Buts de l’équipe 1 en lignes, de l’équipe 2 en colonnes.
      </caption>
      <thead>
        <tr>
          <td className="w-8" />
          {GOALS.map((g) => <th key={g} scope="col">{g}</th>)}
        </tr>
      </thead>
      <tbody>
        {GOALS.map((h) => (
          <tr key={h}>
            <th scope="row">{h}</th>
            {GOALS.map((a) => (
              <td
                key={a}
                className={`h-11 rounded-lg ${h === result.best.home && a === result.best.away ? 'bg-accent font-bold text-on-accent' : 'bg-surface'}`}
              >
                {percent(result.scores[h][a])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <div className="relative isolate overflow-hidden">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full mask-[linear-gradient(#000_calc(100%-8rem),transparent)]" />
      <div className="wrap grid gap-x-4 pt-20 lg:min-h-[53rem] lg:grid-cols-[24rem_1fr] lg:grid-rows-[auto_1fr] lg:pt-28">
        <div className="pointer-events-none relative">{children}</div>
        <div ref={area} className={`-mx-3 mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-12 lg:ml-0 lg:mt-0 lg:h-auto ${failed ? 'px-3 lg:mb-10 lg:self-end lg:px-12' : 'h-72 sm:h-[28rem]'}`}>
          {/* Without WebGL, the table takes the place of the relief */}
          {failed ? table : null}
        </div>
        <div className="mt-4 self-end rounded-3xl border border-line bg-panel p-6 lg:mb-10">
          <p className="font-semibold leading-snug">{failed ? 'Ces chiffres sont calculés' : 'Ce relief est calculé'} par mon modèle. Choisis un match.</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <TeamSelect label="Équipe 1" value={home} other={away} onChange={setHome} />
            <TeamSelect label="Équipe 2" value={away} other={home} onChange={setAway} />
          </div>
          <div aria-live="polite">
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {outcomes.map(({ key, label, value, color }) => (
                <div key={key} className={`flex flex-col-reverse ${color}`}>
                  <dt className="font-medium leading-tight">{label}</dt>
                  <dd className="text-3xl font-bold leading-tight tabular-nums">{value}&nbsp;%</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-base text-soft">
              Score le plus probable&nbsp;: {home} {result.best.home}, {away} {result.best.away}.
            </p>
          </div>
          {failed ? null : (
            <p className="mt-2 text-base leading-snug text-soft">
              Un bloc par score, avec les buts écrits au sol. Plus il est haut, plus le score est probable.
            </p>
          )}
        </div>
      </div>

      {failed ? null : (
        <div className="wrap mt-6 lg:mt-0">
          <details>
            <summary className="link mb-3 w-fit cursor-pointer py-3 font-medium">Voir les scores en tableau</summary>
            {table}
          </details>
        </div>
      )}
    </div>
  )
}
