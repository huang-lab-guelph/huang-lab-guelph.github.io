import type { CSSProperties } from 'react'
import downBase from '@/assets/hero/switch-down-base.webp'
import downHighlight from '@/assets/hero/switch-down-hi.webp'
import upBase from '@/assets/hero/switch-up-base.webp'
import upHighlight from '@/assets/hero/switch-up-hi.webp'

/*
 * Homepage figure: the p97 N-terminal domains switching between the down (ADP, PDB 5FTK) and
 * up (ATPγS, PDB 5FTN) positions. Each state is a pair of alpha masks rendered with 3Dmol.js
 * from the RCSB coordinates, superposed on the D2 ring (3.0 Å Cα RMSD) so only the domains move:
 * the hexamer is painted with the primary token and the N-domains with the accent token, so the
 * figure follows light and dark mode. Other candidates live on the archive/hero-options branch.
 */
const states = [
  { base: downBase, highlight: downHighlight, label: 'down · ADP' },
  { base: upBase, highlight: upHighlight, label: 'up · ATPγS' },
]

const animation = ['animate-state-a', 'animate-state-b']

function mask(url: string): CSSProperties {
  return {
    WebkitMaskImage: `url(${url})`,
    maskImage: `url(${url})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  }
}

/** Uppercase captions would turn γ into Γ; keep lowercase Greek letters as written. */
function KeepGreek({ text }: { text: string }) {
  return (
    <>
      {text.split(/([α-ω]+)/).map((part, i) =>
        /^[α-ω]+$/.test(part) ? (
          <span key={i} className="normal-case">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

export default function HeroFigure() {
  return (
    <figure className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms] lg:col-span-5 lg:max-w-none">
      <div
        className="relative aspect-square"
        role="img"
        aria-label="Side view of the p97 hexamer; its N-terminal domains, highlighted, move between a down (ADP) and an up (ATPγS) position"
      >
        <div className="absolute inset-[8%] rounded-full border border-primary/15" aria-hidden="true" />
        <div className="absolute inset-[22%] rounded-full border border-dashed border-accent/30" aria-hidden="true" />
        {states.map((s, i) => (
          <div key={s.label} aria-hidden="true" className={`absolute inset-0 ${animation[i]}`}>
            <div className="absolute inset-0 bg-primary/90" style={mask(s.base)} />
            <div className="absolute inset-0 bg-accent" style={mask(s.highlight)} />
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          Fig. 1 · p97 N-domains
          <span className="relative ml-2 inline-grid">
            {states.map((s, i) => (
              <span key={s.label} className={`col-start-1 row-start-1 text-accent ${animation[i]}`}>
                <KeepGreek text={s.label} />
              </span>
            ))}
          </span>
        </span>
        <span className="shrink-0">PDB 5FTK · 5FTN</span>
      </figcaption>
    </figure>
  )
}
