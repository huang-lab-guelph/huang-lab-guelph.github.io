import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { TeamMember } from '@/types'
import { teamImage } from '@/lib/teamImages'

interface TeamMemberModalProps {
  member: TeamMember | null
  onClose: () => void
}

/** Profile dialog built on <dialog>, which provides focus trapping, Escape and inert background. */
export default function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (member && !dialog.open) dialog.showModal()
    if (!member && dialog.open) dialog.close()
  }, [member])

  const image = teamImage(member?.image)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="member-name"
      className="m-auto w-[min(44rem,calc(100vw-2rem))] max-h-[min(90vh,52rem)] overflow-hidden rounded-lg border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm open:animate-rise"
    >
      {member && (
        <div className="flex max-h-[inherit] flex-col sm:flex-row">
          {image && (
            <div className="relative h-56 shrink-0 bg-muted sm:h-auto sm:w-64">
              <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          )}
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-border px-7 pb-5 pt-7">
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-primary">{member.role}</p>
                <h2 id="member-name" className="mt-2 text-3xl leading-tight">
                  {member.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close"
                autoFocus
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-6 overflow-y-auto px-7 py-6">
              {member.research && (
                <section>
                  <h3 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">Research</h3>
                  <p className="mt-2 font-serif text-lg leading-snug">{member.research}</p>
                </section>
              )}
              {member.detailedBio && (
                <section>
                  <h3 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">About</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{member.detailedBio}</p>
                </section>
              )}
              {member.education && member.education.length > 0 && (
                <section>
                  <h3 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">Education</h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {member.education.map((edu) => (
                      <li key={edu} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {edu}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
