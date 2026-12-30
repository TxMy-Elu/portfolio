/**
 * Port of the matchday-ai prediction (backend/app/model.py), neutral venue.
 * Ratings and coefficients are the ones trained in that repo (July 2026).
 */
export const teams: [name: string, elo: number][] = [
  ['Espagne', 2331.3],
  ['Argentine', 2250.1],
  ['Angleterre', 2202.5],
  ['France', 2144.8],
  ['Colombie', 2087.3],
  ['Brésil', 2078.9],
  ['Portugal', 2069.8],
  ['Pays-Bas', 2045.0],
  ['Maroc', 2030.8],
  ['Norvège', 2028.5],
  ['Belgique', 2020.1],
  ['Mexique', 2017.6],
  ['Suisse', 2001.1],
  ['Allemagne', 1986.5],
  ['Japon', 1973.2],
  ['Équateur', 1964.7],
  ['Croatie', 1951.5],
  ['Turquie', 1926.6],
  ['Uruguay', 1925.3],
  ['Australie', 1907.2],
  ['Paraguay', 1901.0],
  ['Autriche', 1886.0],
  ['Iran', 1882.9],
  ['Sénégal', 1879.9],
  ['Algérie', 1856.3],
  ['Égypte', 1855.6],
  ['Canada', 1845.0],
  ['Côte d’Ivoire', 1843.5],
  ['Corée du Sud', 1842.1],
  ['États-Unis', 1839.2],
  ['Écosse', 1828.2],
  ['RD Congo', 1810.9],
  ['Suède', 1802.1],
  ['Panama', 1779.4],
  ['République tchèque', 1759.0],
  ['Ouzbékistan', 1732.2],
  ['Jordanie', 1719.2],
  ['Arabie saoudite', 1706.9],
  ['Cap-Vert', 1698.7],
  ['Afrique du Sud', 1695.2],
  ['Ghana', 1682.7],
  ['Bosnie-Herzégovine', 1676.5],
  ['Nouvelle-Zélande', 1675.4],
  ['Irak', 1675.3],
  ['Haïti', 1673.6],
  ['Tunisie', 1661.3],
  ['Curaçao', 1602.7],
  ['Qatar', 1542.3],
]

const OUTCOME = {
  loss: { coef: -0.003281, intercept: 0.01001757 },
  draw: { coef: -5.3745e-05, intercept: -0.185213364 },
  win: { coef: 0.003334746, intercept: 0.175195795 },
}
const GOALS = {
  home: { coef: 0.001732309, intercept: 0.33419904 },
  away: { coef: 0.001892405, intercept: 0.229080976 },
}
const RHO = -0.05
const MAX_GOALS = 8

function poisson(mean: number) {
  const probabilities = [Math.exp(-mean)]
  for (let k = 1; k <= MAX_GOALS; k++) probabilities.push((probabilities[k - 1] * mean) / k)
  return probabilities
}

/** Dixon-Coles correction: only the four lowest scores are adjusted. */
function lowScoreFactor(home: number, away: number, homeMean: number, awayMean: number) {
  if (home === 0 && away === 0) return 1 - homeMean * awayMean * RHO
  if (home === 0 && away === 1) return 1 + homeMean * RHO
  if (home === 1 && away === 0) return 1 + awayMean * RHO
  if (home === 1 && away === 1) return 1 - RHO
  return 1
}

export function predict(homeElo: number, awayElo: number) {
  const diff = homeElo - awayElo

  const weight = ({ coef, intercept }: { coef: number; intercept: number }) => Math.exp(coef * diff + intercept)
  const [win, draw, loss] = [weight(OUTCOME.win), weight(OUTCOME.draw), weight(OUTCOME.loss)]
  const total = win + draw + loss

  const homeGoals = Math.exp(GOALS.home.intercept + GOALS.home.coef * diff)
  const awayGoals = Math.exp(GOALS.away.intercept - GOALS.away.coef * diff)
  const homeDist = poisson(homeGoals)
  const awayDist = poisson(awayGoals)

  // scores[home][away]
  const raw = homeDist.map((p, home) => awayDist.map((q, away) => p * q * lowScoreFactor(home, away, homeGoals, awayGoals)))
  const sum = raw.flat().reduce((a, b) => a + b, 0)
  const scores = raw.map((row) => row.map((p) => p / sum))

  let best = { home: 0, away: 0, p: 0 }
  scores.forEach((row, home) => row.forEach((p, away) => { if (p > best.p) best = { home, away, p } }))

  return { win: win / total, draw: draw / total, loss: loss / total, homeGoals, awayGoals, scores, best }
}
