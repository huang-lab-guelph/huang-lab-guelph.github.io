import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Spectrum from './Spectrum'
import { navigation, profiles } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <Spectrum className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full -translate-y-1/2 text-accent/40" />
      <div className="page-container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-3xl tracking-tight">Huang Lab</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
            From protein structure and dynamics to molecular design. Department of Chemistry, University of
            Guelph.
          </p>
          <a href="mailto:rhuang08@uoguelph.ca" className="mt-6 inline-block font-mono text-sm text-ink-foreground underline decoration-ink-foreground/30 underline-offset-4 hover:decoration-ink-foreground">
            rhuang08@uoguelph.ca
          </a>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">Visit</p>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            MacNaughton Building, MacN-129
            <br />
            Department of Chemistry
            <br />
            University of Guelph
            <br />
            Guelph, ON N1G 1Y4, Canada
          </address>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:col-span-2 lg:col-span-4">
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="hover:underline hover:underline-offset-4">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-muted">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-sm">
              {profiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 hover:underline hover:underline-offset-4">
                    {p.name}
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="page-container flex flex-col gap-2 py-6 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Huang Lab · University of Guelph</p>
          <p>Guelph, Ontario</p>
        </div>
      </div>
    </footer>
  )
}
