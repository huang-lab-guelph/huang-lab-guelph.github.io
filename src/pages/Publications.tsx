import { useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { profiles } from '@/lib/site'
import type { Publication } from '@/types'
import publicationsData from '@/data/publications.json'

const publications = (publicationsData as Publication[]).slice().sort((a, b) => b.number - a.number)

/** Publication 22 onward was published from the Huang Lab at Guelph; earlier work is postdoctoral and graduate. */
const FIRST_INDEPENDENT = 22

type Scope = 'all' | 'lab' | 'preprints'
const scopes: { id: Scope; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lab', label: 'Huang Lab (2020-)' },
  { id: 'preprints', label: 'Preprints' },
]

function Authors({ authors }: { authors: string }) {
  const parts = authors.split(/(Huang R)/)
  return (
    <>
      {parts.map((part, i) =>
        part === 'Huang R' ? (
          <strong key={i} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

function Citation({ pub }: { pub: Publication }) {
  const details = [pub.volume && pub.pages ? `${pub.volume}: ${pub.pages}` : pub.volume || pub.pages, [pub.month, pub.year].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(' · ')
  return (
    <li className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
      <span className="font-mono text-sm tabular-nums text-muted-foreground" aria-label={`Publication ${pub.number}`}>
        {String(pub.number).padStart(2, '0')}
      </span>
      <article>
        <h3 className="font-serif text-xl leading-snug">
          {pub.link ? (
            <a href={pub.link} target="_blank" rel="noopener noreferrer" className="group decoration-primary/40 underline-offset-4 hover:text-primary hover:underline">
              {pub.title}
              <ArrowUpRight className="ml-1 inline h-4 w-4 align-baseline text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ) : (
            pub.title
          )}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          <Authors authors={pub.authors} />
        </p>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="italic text-foreground">{pub.journal}</span>
          {details && <span className="text-muted-foreground">· {details}</span>}
          {pub.status === 'submitted' && <span className="tag">Preprint</span>}
          {pub.status === 'accepted' && <span className="tag">In press</span>}
        </p>
        {pub.resources && pub.resources.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-4">
            {pub.resources.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="link-arrow text-[0.8125rem]">
                {r.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </p>
        )}
      </article>
    </li>
  )
}

export default function Publications() {
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<Scope>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications.filter((p) => {
      if (scope === 'lab' && p.number < FIRST_INDEPENDENT) return false
      if (scope === 'preprints' && p.status !== 'submitted') return false
      if (!q) return true
      return [p.title, p.authors, p.journal, String(p.year)].some((f) => f.toLowerCase().includes(q))
    })
  }, [query, scope])

  const years = [...new Set(filtered.map((p) => p.year))]
  // Mark where the lab's own record ends and Dr. Huang's earlier work begins, when both are visible.
  const showBoundary = filtered.some((p) => p.number >= FIRST_INDEPENDENT) && filtered.some((p) => p.number < FIRST_INDEPENDENT)
  const scholar = profiles.filter((p) => p.name === 'Google Scholar' || p.name === 'ORCID')

  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Papers, preprints and chapters"
        intro={`${publications.length} publications spanning NMR methods, protein dynamics and the mechanisms of molecular machines.`}
        actions={scholar.map((p) => (
          <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            {p.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ))}
      />

      <div className="page-container py-12 sm:py-16">
        <div className="sticky top-16 z-10 -mx-5 mb-6 flex flex-col gap-3 border-b border-border bg-background/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div role="radiogroup" aria-label="Show" className="flex flex-wrap gap-1.5">
            {scopes.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={scope === s.id}
                onClick={() => setScope(s.id)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  scope === s.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search publications</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, author, journal"
              className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/25"
            />
          </label>
        </div>

        <p className="mb-8 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground" aria-live="polite">
          Showing {filtered.length} of {publications.length}
        </p>

        {years.length === 0 && <p className="py-16 text-center text-muted-foreground">No publications match “{query}”.</p>}

        <div className="space-y-14">
          {years.map((year) => {
            const items = filtered.filter((p) => p.year === year)
            return (
              <section key={year} aria-labelledby={`y-${year}`} className="grid gap-4 lg:grid-cols-12">
                <h2 id={`y-${year}`} className="font-serif text-4xl tabular-nums text-foreground/90 lg:sticky lg:top-40 lg:col-span-2 lg:self-start">
                  {year}
                </h2>
                <ol className="divide-y divide-border border-t border-border lg:col-span-10">
                  {items.map((p) => (
                    <BoundaryAware key={p.id} pub={p} showBoundary={showBoundary} />
                  ))}
                </ol>
              </section>
            )
          })}
        </div>

        <p className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
          Publications 1-{FIRST_INDEPENDENT - 1} are from Dr. Huang&rsquo;s graduate and postdoctoral work, before the lab&rsquo;s founding at
          the University of Guelph in 2020.
        </p>
      </div>
    </>
  )
}

function BoundaryAware({ pub, showBoundary }: { pub: Publication; showBoundary: boolean }) {
  const isFirstEarlier = pub.number === FIRST_INDEPENDENT - 1
  if (!(showBoundary && isFirstEarlier)) return <Citation pub={pub} />
  return (
    <>
      <li className="py-5" aria-hidden="true">
        <p className="eyebrow">Before the Huang Lab · Postdoctoral and graduate work</p>
      </li>
      <Citation pub={pub} />
    </>
  )
}
