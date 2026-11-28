import { ArrowUpRight, Mail } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { LAB_EMAIL, profiles } from '@/lib/site'

const interests = ['Protein science', 'Biomolecular NMR spectroscopy', 'Structural biology', 'Protein dynamics']

const places = [
  { label: 'Lab', room: 'MacN-129' },
  { label: 'Office', room: 'MacN-124' },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Join & contact"
        title="Join the Huang Lab"
        intro="We are currently recruiting motivated undergraduate and graduate students (MSc & PhD). Join us if you are interested in protein science or biomolecular NMR."
        actions={
          <a href={`mailto:${LAB_EMAIL}`} className="btn btn-primary px-6 py-3">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email Dr. Huang to apply
          </a>
        }
      />

      <div className="page-container space-y-20 py-16 sm:py-20">
        <section className="grid gap-10 lg:grid-cols-12" aria-labelledby="apply">
          <div className="lg:col-span-4">
            <p className="eyebrow">Prospective students</p>
            <h2 id="apply" className="mt-4 text-3xl">
              How to apply
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-border border-y border-border">
              <li className="grid gap-1 py-5 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-sm text-accent">01</span>
                <p>
                  Email <a href={`mailto:${LAB_EMAIL}`} className="link-inline">Dr. Rui Huang</a> to apply, telling her a little
                  about yourself and what draws you to the lab's research.
                </p>
              </li>
              <li className="grid gap-1 py-5 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-sm text-accent">02</span>
                <p>
                  Graduate applicants also apply through the{' '}
                  <a href="https://gwc2.on.ca/how-to-apply/" target="_blank" rel="noopener noreferrer" className="link-inline">
                    Guelph-Waterloo Centre for Graduate Work in Chemistry and Biochemistry (GWC²)
                  </a>
                  .
                </p>
              </li>
            </ol>
            <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">Areas you will work in</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i} className="tag normal-case tracking-normal">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-10 border-t border-border pt-16 lg:grid-cols-12" aria-labelledby="find">
          <div className="lg:col-span-4">
            <p className="eyebrow">Visit</p>
            <h2 id="find" className="mt-4 text-3xl">
              Find us
            </h2>
            <address className="mt-6 not-italic leading-relaxed text-muted-foreground">
              Department of Chemistry
              <br />
              University of Guelph
              <br />
              MacNaughton Building
              <br />
              482 Gordon St, Guelph, ON N1G 1Y4
              <br />
              Canada
            </address>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {places.map((p) => (
                <div key={p.label} className="bg-card p-5">
                  <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">{p.label}</dt>
                  <dd className="mt-1 font-serif text-2xl">{p.room}</dd>
                </div>
              ))}
            </dl>
            <a href="https://www.uoguelph.ca/chemistry/" target="_blank" rel="noopener noreferrer" className="link-arrow mt-6">
              Department of Chemistry <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <div className="surface aspect-[4/3] overflow-hidden sm:aspect-video">
              <iframe
                src="https://maps.google.com/maps?q=MacNaughton%20Building%2C%20University%20of%20Guelph&z=16&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of the MacNaughton Building, University of Guelph"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-border pt-16" aria-labelledby="online">
          <p className="eyebrow">Online</p>
          <h2 id="online" className="mt-4 text-3xl">
            Elsewhere on the web
          </h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((p) => (
              <li key={p.href} className="bg-card">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-4 p-6 transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span>
                    <span className="block font-serif text-xl">{p.name}</span>
                    <span className="mt-1 block font-mono text-xs text-muted-foreground">{p.handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
