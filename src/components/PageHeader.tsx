import { ReactNode } from 'react'
import Spectrum from './Spectrum'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  actions?: ReactNode
}

/** The top of every interior page: eyebrow, serif title, lede, and a spectrum hairline. */
export default function PageHeader({ eyebrow, title, intro, actions }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-border bg-paper">
      <div className="page-container pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="animate-rise">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl leading-[1.05] sm:text-6xl">{title}</h1>
          {intro && <div className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</div>}
          {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      </div>
      <Spectrum className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full text-primary/25" />
    </header>
  )
}
