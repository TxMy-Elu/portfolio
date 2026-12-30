export default function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-semibold text-accent">
      {children}<span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}
