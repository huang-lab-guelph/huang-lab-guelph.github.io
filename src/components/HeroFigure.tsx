import type { CSSProperties } from 'react'
import type { HeroVariant } from '@/lib/heroVariants'
import P47Spectrum from './P47Spectrum'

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

export default function HeroFigure({ variant }: { variant: HeroVariant }) {
  const animated = variant.frames.length > 1
  return (
    <figure className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms] lg:col-span-5 lg:max-w-none">
      <div className="relative aspect-square" role="img" aria-label={variant.alt}>
        {variant.spectrum ? (
          <P47Spectrum />
        ) : (
          <>
            <div className="absolute inset-[8%] rounded-full border border-primary/15" aria-hidden="true" />
            <div className="absolute inset-[22%] rounded-full border border-dashed border-accent/30" aria-hidden="true" />
          </>
        )}
        {variant.frames.map((f, i) => (
          <div
            key={f.base}
            aria-hidden="true"
            className={`absolute inset-0 ${animated ? (i === 0 ? 'animate-state-a' : 'animate-state-b') : ''}`}
          >
            <div className="absolute inset-0 bg-primary/90" style={mask(f.base)} />
            {f.highlight && <div className="absolute inset-0 bg-accent" style={mask(f.highlight)} />}
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          Fig. 1 · <KeepGreek text={variant.caption} />
          {variant.spectrum && (
            <>
              {' · '}
              <span className="text-primary">folded</span> / <span className="text-accent">disordered</span>
            </>
          )}
          {animated && (
            <span className="relative ml-2 inline-grid">
              {variant.frames.map((f, i) => (
                <span key={f.label} className={`col-start-1 row-start-1 text-accent ${i === 0 ? 'animate-state-a' : 'animate-state-b'}`}>
                  <KeepGreek text={f.label} />
                </span>
              ))}
            </span>
          )}
        </span>
        <span className="shrink-0">{variant.source}</span>
      </figcaption>
    </figure>
  )
}
