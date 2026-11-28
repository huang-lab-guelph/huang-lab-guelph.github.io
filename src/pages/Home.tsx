import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import Spectrum from '@/components/Spectrum'
import SectionHeading from '@/components/SectionHeading'
import { formatNewsDate, galleryThumb } from '@/lib/format'
import { LAB_EMAIL } from '@/lib/site'
import type { GalleryCollection, NewsItem, Publication, TeamMember } from '@/types'
import newsData from '@/data/news.json'
import publicationsData from '@/data/publications.json'
import teamData from '@/data/team.json'
import galleryData from '@/data/gallery.json'
import p97Structure from '@/assets/research/p97-5ftk-watermark.webp'
import mitoFigure from '@/assets/research/mitochondrial-proteases.png'
import p97Figure from '@/assets/research/p97.png'

const news = newsData as NewsItem[]
const publications = publicationsData as Publication[]
const team = teamData as TeamMember[]
const gallery = galleryData as GalleryCollection[]

const currentMembers = team.filter((m) => m.category !== 'alumni').length
const alumniCount = team.filter((m) => m.category === 'alumni').length

const researchThemes = [
  {
    index: '01',
    title: 'Mitochondrial AAA proteases',
    summary:
      'Two AAA proteases, i-AAA and m-AAA, survey both surfaces of the mitochondrial inner membrane, removing damaged or misfolded proteins and regulating mitochondrial biosynthesis, metabolism and dynamics. We seek structural and dynamic insight into how they work.',
    figure: mitoFigure,
    alt: 'Diagram of the network of mitochondrial protein degradation machines',
  },
  {
    index: '02',
    title: 'AAA+ ATPases',
    summary:
      'Molecular machines that turn the chemical energy of ATP hydrolysis into mechanical force to remodel substrates. We study unfoldases such as VAT and p97, and the interplay with their substrates and cofactors.',
    figure: p97Figure,
    alt: 'p97 structures in ADP- and ATP-bound states alongside methyl-TROSY NMR spectra',
  },
]

const understand = [
  'Nuclear magnetic resonance (NMR) spectroscopy',
  'Structural biology',
  'Quantitative biophysics',
  'Biochemistry',
  'Computational approaches',
]
const design = ['Generative AI', 'De novo protein design', 'Protein engineering', 'Aptamer discovery']

function pick(slug: string, index: number) {
  return gallery.find((c) => c.slug === slug)?.images[index]
}
const labLife = [
  pick('group-photos', 1),
  pick('escape-room-2026', 0),
  pick('conferences-2026', 3),
  pick('group-photos', 0),
  pick('fun-times', 0),
].filter(
  (img): img is NonNullable<typeof img> => Boolean(img),
)

function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="page-container grid items-center gap-10 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="animate-rise lg:col-span-7">
          <p className="eyebrow">Department of Chemistry · University of Guelph</p>
          <h1 className="mt-6 text-balance text-5xl leading-[1] tracking-tight sm:text-7xl lg:text-[4.75rem]">
            From protein structure and dynamics to <em className="font-normal text-primary">molecular design</em>
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            How do proteins move, communicate, and work together to carry out essential biological functions? How can we
            harness this knowledge to engineer molecules that selectively control their activities?
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn btn-primary px-6 py-3 text-[0.9375rem]">
              Join the lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/research" className="btn btn-outline px-6 py-3 text-[0.9375rem]">
              Explore our research
            </Link>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms] lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-square">
            <div className="absolute inset-[8%] rounded-full border border-primary/15" aria-hidden="true" />
            <div className="absolute inset-[22%] rounded-full border border-dashed border-accent/30" aria-hidden="true" />
            <div
              role="img"
              aria-label="Ribbon model of the human p97 hexamer"
              className="absolute inset-0 bg-primary/90"
              style={{
                WebkitMaskImage: `url(${p97Structure})`,
                maskImage: `url(${p97Structure})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </div>
          <figcaption className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
            <span>Fig. 1 · Human p97 hexamer</span>
            <span>PDB 5FTK</span>
          </figcaption>
        </figure>
      </div>
      <Spectrum animate className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-primary/30" />
    </section>
  )
}

function AtAGlance() {
  const stats = [
    { value: currentMembers, label: 'Current members' },
    { value: publications.length, label: 'Publications' },
    { value: alumniCount, label: 'Alumni' },
    { value: 2020, label: 'Founded at Guelph' },
  ]
  return (
    <section aria-label="The lab at a glance" className="border-b border-border">
      <dl className="page-container grid grid-cols-2 divide-border sm:grid-cols-4 sm:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="py-8 sm:px-6 sm:first:pl-0">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">{s.label}</dt>
            <dd className="mt-2 font-serif text-4xl tabular-nums tracking-tight sm:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function ApproachColumn({ step, title, items }: { step: string; title: string; items: string[] }) {
  return (
    <div className="bg-card p-7 sm:p-8">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent">{step}</p>
      <h3 className="mt-2 text-2xl">{title}</h3>
      <ul className="mt-5 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[0.9375rem] leading-snug">
            <span className="mt-[0.45rem] h-1 w-3 shrink-0 bg-primary/60" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function About() {
  return (
    <section className="page-container py-24" aria-labelledby="about-heading">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">About the lab</p>
          <h2 id="about-heading" className="mt-4 text-balance text-3xl leading-tight sm:text-4xl">
            Structure, dynamics, interactions and function
          </h2>
        </div>
        <div className="prose-body space-y-5 lg:col-span-7">
          <p>
            At the Huang Lab, we explore the intricate relationships between protein structure, dynamics, interactions,
            and function. Our research focuses on macromolecular assemblies, ATP-driven molecular machines, and
            intrinsically disordered proteins, with particular interests in conformational dynamics, allosteric
            regulation, and molecular mechanisms underlying cellular function in health and disease.
          </p>
          <p>
            We combine advanced nuclear magnetic resonance (NMR) spectroscopy with complementary structural biology,
            quantitative biophysics, biochemistry, and computational approaches to uncover the molecular principles
            governing protein function. By integrating these fundamental insights with emerging technologies in
            generative AI, de novo protein design, protein engineering, and aptamer discovery, we aim to develop
            innovative molecular tools to probe, manipulate, and ultimately reprogram biological function for
            therapeutic and diagnostic applications.
          </p>
        </div>
      </div>

      <div className="relative mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
        <ApproachColumn step="Understand" title="Uncover the molecular principles" items={understand} />
        <ApproachColumn step="Design" title="Probe, manipulate and reprogram" items={design} />
        <span
          className="absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-primary md:flex"
          aria-hidden="true"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </section>
  )
}

function ResearchThemes() {
  return (
    <section className="page-container pb-24 pt-8" aria-labelledby="research-heading">
      <SectionHeading
        id="research-heading"
        eyebrow="Research"
        title="Molecular machines that keep the cell in balance"
        action={
          <Link to="/research" className="link-arrow">
            Research programme <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {researchThemes.map((t) => (
          <Link
            key={t.index}
            to="/research"
            className="group surface flex flex-col overflow-hidden transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex aspect-[16/9] items-center justify-center border-b border-border bg-white p-6">
              <img src={t.figure} alt={t.alt} loading="lazy" className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="font-mono text-xs text-accent">{t.index}</p>
              <h3 className="mt-2 text-2xl">{t.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t.summary}</p>
              <span className="link-arrow mt-6">
                Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function JoinBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground" aria-labelledby="join-heading">
      <Spectrum className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-accent/25" />
      <div className="page-container relative grid gap-10 py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted before:block before:h-px before:w-8 before:bg-accent">
            Now recruiting
          </p>
          <h2 id="join-heading" className="mt-5 text-balance text-4xl leading-tight text-ink-foreground sm:text-5xl">
            Curious how proteins work? Come find out with us.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            We are recruiting motivated undergraduate and graduate students (MSc &amp; PhD) at all levels. If you are
            interested in protein science or biomolecular NMR, we would love to hear from you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a href={`mailto:${LAB_EMAIL}`} className="btn btn-on-ink px-6 py-3">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email Dr. Huang
          </a>
          <Link to="/group" className="btn border border-ink-foreground/25 px-6 py-3 text-ink-foreground hover:bg-ink-foreground/10 focus-visible:ring-offset-ink">
            Meet the team
          </Link>
        </div>
      </div>
    </section>
  )
}

function LatestNews() {
  return (
    <section className="page-container py-24" aria-labelledby="news-heading">
      <SectionHeading
        id="news-heading"
        eyebrow="News"
        title="Latest from the lab"
        action={
          <Link to="/news" className="link-arrow">
            All news <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
        {news.slice(0, 3).map((item) => (
          <li key={item.id} className="flex flex-col bg-card p-7">
            <time dateTime={item.date} className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {formatNewsDate(item.date)}
            </time>
            <h3 className="mt-4 text-xl leading-snug">{item.title}</h3>
            <p className="mt-3 line-clamp-4 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.content}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function RecentPublications() {
  const recent = [...publications].sort((a, b) => b.number - a.number).slice(0, 4)
  return (
    <section className="border-y border-border bg-card/60" aria-labelledby="pubs-heading">
      <div className="page-container py-24">
        <SectionHeading
          id="pubs-heading"
          eyebrow="Publications"
          title="Recent work"
          action={
            <Link to="/publications" className="link-arrow">
              All {publications.length} publications <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="divide-y divide-border border-y border-border">
          {recent.map((p) => (
            <li key={p.id} className="grid gap-2 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6">
              <span className="font-mono text-sm text-muted-foreground">{p.year}</span>
              <div>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="group font-serif text-xl leading-snug hover:text-primary">
                    {p.title}
                    <ArrowUpRight className="ml-1 inline h-4 w-4 align-baseline text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-serif text-xl leading-snug">{p.title}</span>
                )}
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="italic">{p.journal}</span>
                  {p.status === 'submitted' && <span className="tag ml-2 align-middle">Preprint</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function LabLife() {
  return (
    <section className="page-container py-24" aria-labelledby="life-heading">
      <SectionHeading
        id="life-heading"
        eyebrow="Lab life"
        title="Science is a team sport"
        action={
          <Link to="/gallery" className="link-arrow">
            Gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
        {labLife.map((img, i) => (
          <Link
            key={img.src}
            to="/gallery"
            className={`group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              i === 0 ? 'col-span-2 lg:row-span-2 lg:aspect-auto' : ''
            }`}
          >
            <img
              src={galleryThumb(img.src)}
              alt={img.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-10 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {img.caption}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <AtAGlance />
      <About />
      <ResearchThemes />
      <JoinBand />
      <LatestNews />
      <RecentPublications />
      <LabLife />
    </>
  )
}
