import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center py-16">
      <h1 className="max-w-[16ch] text-[clamp(2.625rem,5.5vw,5rem)]">Cette page n’existe pas.</h1>
      <p className="mt-5 max-w-[40ch] text-xl text-soft">
        Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.
      </p>
      <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="/" className="btn">Retour à l’accueil</a>
        <a href="/cv" className="link inline-flex min-h-11 items-center font-semibold">Lire mon CV</a>
      </p>
    </main>
  )
}
