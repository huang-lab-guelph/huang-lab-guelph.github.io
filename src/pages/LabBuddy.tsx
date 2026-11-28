import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import Spectrum from '@/components/Spectrum'

const LABBUDDY_URL = 'https://lab-buddy.juan1505.workers.dev'
const PLANNER_PATH = `${import.meta.env.BASE_URL}labbuddy/nmr-titration/`

const capabilities = [
  {
    title: 'Knowledge base',
    description: 'Protocols, instrument how-tos and onboarding notes, written and kept current by lab members inside the app.',
    status: 'Being built',
  },
  {
    title: 'Project tracking',
    description: 'A shared view of what each project needs next and who is carrying it.',
    status: 'Planned',
  },
]

export default function LabBuddy() {
  return (
    <>
      <PageHeader
        eyebrow="LabBuddy"
        title="Tools and working knowledge"
        intro="LabBuddy is a separate workspace where the lab keeps its day-to-day working knowledge. It is early, and we are building it one piece at a time. Some tools are open to everyone."
      />

      <div className="page-container space-y-20 py-16 sm:py-20">
        <section aria-labelledby="tools">
          <p className="eyebrow">Open tools</p>
          <h2 id="tools" className="mt-4 text-3xl">
            Available to everyone
          </h2>
          <a
            href={PLANNER_PATH}
            className="group surface relative mt-8 grid overflow-hidden transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:grid-cols-12"
          >
            <div className="relative flex min-h-[12rem] items-end overflow-hidden border-b border-border bg-paper p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
              <Spectrum className="absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 text-primary/60" />
              <span className="relative font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">Runs in your browser · Works offline</span>
            </div>
            <div className="p-7 sm:p-9 lg:col-span-7">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-primary">Tool</p>
              <h3 className="mt-2 text-3xl">NMR Titration Planner</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                Plan NMR titrations with the simulation-guided &ldquo;swapping&rdquo; strategy: simulate 1:1 binding curves,
                work out swap volumes, and get a quick K<sub>d</sub> estimate. Based on Dcosta, Black &amp; Huang, Can J Chem
                (2024).
              </p>
              <span className="link-arrow mt-6">
                Open the planner <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </a>
        </section>

        <section aria-labelledby="members" className="grid gap-10 border-t border-border pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">For lab members</p>
            <h2 id="members" className="mt-4 text-3xl">
              The workspace
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {capabilities.map((c) => (
                <li key={c.title} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <h3 className="text-xl">{c.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{c.description}</p>
                  </div>
                  <span className="tag shrink-0 self-start">{c.status}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-6 rounded-lg bg-secondary/70 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Sign-in is limited to lab members with an approved lab email address.
              </p>
              <a href={LABBUDDY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0">
                Open LabBuddy <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
