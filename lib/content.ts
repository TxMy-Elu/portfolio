export const siteUrl = 'https://www.tom-doguet.app'

export const seo = {
  title: 'Tom Doguet · Assistant chef de projet informatique',
  description:
    'Tom Doguet, assistant chef de projet informatique en alternance chez Batigère à Metz. Concepteur développeur, en mastère MAALSI au CESI.',
  tagline: 'Du code au pilotage de projet.',
}

export const profile = {
  name: 'Tom Doguet',
  role: 'Assistant chef de projet informatique',
  location: 'Metz, France',
  email: 'to.doguet@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/tom-doguet-7b8457271',
    github: 'https://github.com/TxMy-Elu',
  },
  quote: 'Un bon logiciel n’est pas celui qui sort le plus vite, c’est celui qui a encore du sens un an plus tard.',
}

export type Experience = {
  id: string
  role: string
  org: string
  period: string
  current?: boolean
  points: string[]
}

export const experiences: Experience[] = [
  {
    id: 'chef-de-projet',
    role: 'Assistant chef de projet informatique',
    org: 'Batigère, en alternance',
    period: 'Depuis 2026',
    current: true,
    points: [
      'Planning projet, jalons et suivi d’avancement',
      'Comptes rendus de réunion et coordination des parties prenantes',
      'Suivi des risques',
      'Interface entre équipes de développement et équipes métier',
    ],
  },
  {
    id: 'concepteur',
    role: 'Concepteur logiciels',
    org: 'Batigère, en alternance',
    period: '2025 - 2026',
    points: [
      'Développement applicatif sur le système d’information',
      'Conception et maintenance de traitements PL/SQL',
      'Mise en œuvre de flux ETL',
      'Travail en production sur des bases et schémas existants',
    ],
  },
  {
    id: 'sendix',
    role: 'Développeur web, en stage',
    org: 'Sendix',
    period: '2025',
    points: [
      'Conception et développement de Wisikard en Laravel et Tailwind CSS',
      'Modélisation des données et logique métier',
      'Mise en production sur wisikard.fr et passation à l’équipe',
    ],
  },
]

export type Education = {
  title: string
  school: string
  period: string
  current?: boolean
}

export const education: Education[] = [
  { title: 'Mastère MAALSI (Manager en architecture et applications logicielles des SI)', school: 'CESI, en alternance', period: '2026 - 2028', current: true },
  { title: 'Bachelor CDA (Concepteur développeur d’applications)', school: 'CESI, en alternance', period: '2025 - 2026' },
  { title: 'BTS SIO', school: 'Lycée Raymond Poincaré', period: '2023 - 2025' },
  { title: '1re année informatique', school: 'Université de Lorraine', period: '2022 - 2023' },
  { title: 'Baccalauréat STI2D', school: 'Lycée Raymond Poincaré', period: '2022' },
]

export type Project = {
  name: string
  tagline: string
  description: string
  stack: string[]
  live: string
}

export const featuredProject = {
  name: 'matchday-ai',
  tagline: 'Prédire les matchs de la Coupe du monde 2026',
  stack: ['Python', 'FastAPI', 'scikit-learn', 'statsmodels', 'React'],
  repo: 'https://github.com/TxMy-Elu/matchday-ai',
  // Figures come from the repo: README.md and backend/ratings/backtest_2018.json
  story: [
    {
      title: 'Le problème',
      text: 'La France et l’Argentine ne se sont affrontées que 13 fois depuis 1930. Un modèle qui apprendrait affiche par affiche n’aurait presque aucun exemple.',
    },
    {
      title: 'Mon choix',
      text: 'Noter chaque équipe avec un Elo recalculé sur plus de 49 000 matchs depuis 1872, puis estimer les buts avec une loi de Poisson corrigée. Chaque chiffre affiché peut se vérifier à la main.',
    },
    {
      title: 'Le résultat',
      text: '60 % d’issues bien prédites sur 8 210 matchs joués depuis 2018, contre 48 % en misant toujours sur l’issue la plus fréquente.',
    },
  ],
}

export const projects: Project[] = [
  {
    name: 'Wisikard',
    tagline: 'La carte de visite numérique de Sendix',
    description:
      'Pendant mon stage chez Sendix en 2025, j’ai conçu et développé Wisikard, de la modélisation des données à la mise en production. L’équipe Sendix a pris la suite et fait vivre le site aujourd’hui.',
    stack: ['Laravel', 'Tailwind CSS'],
    live: 'https://wisikard.fr',
  },
]

export const skills = [
  { domain: 'Pilotage', items: ['Gestion de projet', 'Méthodes agiles', 'Planning et jalons', 'Suivi des risques', 'Recueil de besoin'] },
  { domain: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Flutter'] },
  { domain: 'Backend', items: ['Laravel', 'Spring Boot', 'Java', 'PHP', 'FastAPI'] },
  { domain: 'Données et ML', items: ['PL/SQL', 'SQL Oracle', 'ETL Talend', 'MySQL', 'PostgreSQL', 'Python', 'scikit-learn', 'statsmodels'] },
  { domain: 'Outils', items: ['Git', 'Figma', 'IntelliJ', 'VS Code', 'Vercel'] },
]
