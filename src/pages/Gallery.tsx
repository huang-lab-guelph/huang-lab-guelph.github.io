import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { galleryThumb } from '@/lib/format'
import type { GalleryCollection } from '@/types'
import galleryData from '@/data/gallery.json'

const collections = galleryData as GalleryCollection[]

interface Selection {
  collection: number
  image: number
}

function Lightbox({ selection, onClose, onMove }: { selection: Selection | null; onClose: () => void; onMove: (delta: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (selection && !dialog.open) dialog.showModal()
    if (!selection && dialog.open) dialog.close()
  }, [selection])

  useEffect(() => {
    if (!selection) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onMove(-1)
      if (e.key === 'ArrowRight') onMove(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selection, onMove])

  const collection = selection ? collections[selection.collection] : null
  const image = collection && selection ? collection.images[selection.image] : null

  const navButton =
    'absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={image ? image.caption : 'Photo viewer'}
      className="m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
    >
      {collection && image && selection && (
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/60">
              {collection.title} · {selection.image + 1} / {collection.images.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close photo viewer"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            {collection.images.length > 1 && (
              <button type="button" onClick={() => onMove(-1)} className={`${navButton} left-3 sm:left-6`} aria-label="Previous photo">
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            <img key={image.src} src={image.src} alt={image.alt} className="max-h-full max-w-full animate-rise rounded object-contain" />
            {collection.images.length > 1 && (
              <button type="button" onClick={() => onMove(1)} className={`${navButton} right-3 sm:right-6`} aria-label="Next photo">
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="px-5 py-5 text-center font-serif text-lg text-white/90">{image.caption}</p>
        </div>
      )}
    </dialog>
  )
}

export default function Gallery() {
  const [selection, setSelection] = useState<Selection | null>(null)

  const move = useCallback((delta: number) => {
    setSelection((s) => {
      if (!s) return s
      const n = collections[s.collection].images.length
      return { ...s, image: (s.image + delta + n) % n }
    })
  }, [])

  return (
    <>
      <PageHeader eyebrow="Gallery" title="Lab life" intro="Group photos, conferences, celebrations and the occasional escape room." />

      <div className="page-container py-12 sm:py-16">
        <nav aria-label="Collections" className="mb-14 flex flex-wrap gap-2">
          {collections.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(c.slug)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="tag normal-case tracking-normal hover:border-primary/40 hover:text-primary"
            >
              {c.title}
            </a>
          ))}
        </nav>

        <div className="space-y-20">
          {collections.map((collection, ci) => (
            <section key={collection.slug} id={collection.slug} aria-labelledby={`${collection.slug}-h`} className="scroll-mt-24">
              <div className="mb-6 flex flex-col gap-1 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 id={`${collection.slug}-h`} className="text-3xl leading-tight">
                  {collection.title}
                </h2>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {collection.images.length} photos
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {collection.images.map((image, ii) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setSelection({ collection: ci, image: ii })}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={`Open photo: ${image.caption}`}
                    >
                      <img
                        src={galleryThumb(image.src)}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          // Fall back to the original if a thumbnail has not been generated yet.
                          const img = e.currentTarget
                          if (img.src !== new URL(image.src, location.href).href) img.src = image.src
                        }}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-10 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {image.caption}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <Lightbox selection={selection} onClose={() => setSelection(null)} onMove={move} />
    </>
  )
}
