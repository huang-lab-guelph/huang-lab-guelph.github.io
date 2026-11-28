import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail, User } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import SectionHeading from '@/components/SectionHeading'
import TeamMemberModal from '@/components/TeamMemberModal'
import { teamImage } from '@/lib/teamImages'
import { LAB_EMAIL, profiles } from '@/lib/site'
import type { TeamMember } from '@/types'
import teamData from '@/data/team.json'

const team = teamData as TeamMember[]
const leader = team.find((m) => m.category === 'leader')
const graduates = team.filter((m) => m.category === 'graduate')
const undergrads = team.filter((m) => m.category === 'undergraduate')
const alumni = team.filter((m) => m.category === 'alumni')

function Portrait({ member, className = '' }: { member: TeamMember; className?: string }) {
  const src = teamImage(member.image)
  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      {src ? (
        <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      ) : (
        <User className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-muted-foreground/40" aria-hidden="true" />
      )}
    </div>
  )
}

function MemberCard({ member, onOpen }: { member: TeamMember; onOpen: (m: TeamMember) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(member)}
        className="group block w-full text-left focus-visible:outline-none"
        aria-haspopup="dialog"
      >
        <Portrait member={member} className="aspect-[4/5] rounded-lg ring-offset-2 ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-ring" />
        <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-primary">
          {member.role}
          {member.startYear ? ` · since ${member.startYear}` : ''}
        </p>
        <h3 className="mt-1.5 text-2xl leading-tight decoration-primary/40 underline-offset-4 group-hover:underline">{member.name}</h3>
        {member.research && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.research}</p>}
      </button>
    </li>
  )
}

export default function Group() {
  const [selected, setSelected] = useState<TeamMember | null>(null)

  return (
    <>
      <TeamMemberModal member={selected} onClose={() => setSelected(null)} />

      <PageHeader
        eyebrow="People"
        title="The team"
        intro="Chemists, biochemists and toxicologists at every stage, from fourth-year research projects to PhDs, working together on protein machines."
        actions={
          <Link to="/contact" className="btn btn-primary">
            We are recruiting at all levels <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="page-container space-y-24 py-16 sm:py-20">
        {leader && (
          <section aria-labelledby="pi-heading" className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Portrait member={leader} className="aspect-[4/5] rounded-lg" />
            </div>
            <div className="lg:col-span-8 lg:pl-6">
              <p className="eyebrow">Principal investigator</p>
              <h2 id="pi-heading" className="mt-4 text-4xl sm:text-5xl">
                Dr. Rui Huang
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">{leader.bio}</p>

              <h3 className="mt-10 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">Training</h3>
              <ol className="mt-4 divide-y divide-border border-y border-border">
                {[...(leader.education ?? [])].reverse().map((step) => (
                  <li key={step} className="py-3.5 text-[0.9375rem]">
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`mailto:${LAB_EMAIL}`} className="btn btn-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" /> {LAB_EMAIL}
                </a>
                {profiles.slice(0, 3).map((p) => (
                  <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {p.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="grad-heading">
          <SectionHeading id="grad-heading" eyebrow={`${graduates.length} members`} title="Graduate students" />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {graduates.map((m) => (
              <MemberCard key={m.id} member={m} onOpen={setSelected} />
            ))}
          </ul>
        </section>

        {undergrads.length > 0 && (
          <section aria-labelledby="ug-heading">
            <SectionHeading
              id="ug-heading"
              eyebrow={`${undergrads.length} ${undergrads.length === 1 ? 'member' : 'members'}`}
              title="Undergraduate researchers"
            />
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {undergrads.map((m) => (
                <MemberCard key={m.id} member={m} onOpen={setSelected} />
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="alumni-heading">
          <SectionHeading id="alumni-heading" eyebrow={`${alumni.length} alumni`} title="Where our trainees go next" />
          <ul className="divide-y divide-border border-y border-border">
            <li aria-hidden="true" className="hidden grid-cols-12 gap-6 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground md:grid">
              <span className="col-span-3">Name</span>
              <span className="col-span-5">Training in the lab</span>
              <span className="col-span-4">Now</span>
            </li>
            {alumni.map((m) => (
              <li key={m.id} className="grid gap-1 py-4 md:grid-cols-12 md:gap-6">
                <span className="font-serif text-lg md:col-span-3">{m.name}</span>
                <span className="text-sm text-muted-foreground md:col-span-5 md:pt-1">{[m.degree, m.bio].filter(Boolean).join(', ')}</span>
                <span className="text-sm md:col-span-4 md:pt-1">
                  {m.currentPosition ? (
                    <>
                      <span className="sr-only">Now: </span>
                      {m.currentPosition}
                    </>
                  ) : (
                    <span className="hidden text-muted-foreground/60 md:inline">-</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
