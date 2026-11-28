import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import mitochondrialProteases from '@/assets/research/mitochondrial-proteases.png'
import p97Figure from '@/assets/research/p97.png'

function Figure({ src, alt, caption, label }: { src: string; alt: string; caption: string; label: string }) {
  return (
    <figure>
      <div className="surface flex items-center justify-center bg-white p-4 sm:p-6">
        <img src={src} alt={alt} loading="lazy" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
        <span className="mr-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground">{label}</span>
        {caption}
      </figcaption>
    </figure>
  )
}

export default function Research() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Structure and dynamics dictate function"
        intro={
          <p>
            Our group is interested in understanding the molecular mechanisms of protein complexes through detailed
            characterization of their structures and dynamics. In particular, we are fascinated by supramolecular
            assemblies/molecular machines which play a central role in maintaining proteostasis in the cell, such as the
            proteasome and various AAA+ unfoldases and proteases.
          </p>
        }
      />

      <div className="page-container py-16 sm:py-20">
        <section className="grid gap-8 border-b border-border pb-16 lg:grid-cols-12" aria-labelledby="approach">
          <div className="lg:col-span-4">
            <p className="eyebrow">Approach</p>
            <h2 id="approach" className="mt-4 text-3xl">
              Seeing proteins in motion
            </h2>
          </div>
          <div className="prose-body space-y-5 lg:col-span-8">
            <p>
              We use advanced Nuclear Magnetic Resonance (NMR) techniques to study the structural and dynamic details of
              proteins, and explore the correlations between structure/dynamics and function. We seek to uncover how these
              complex molecular assemblies work, shed light on how certain mutations in these proteins cause diseases, and
              provide strategies on intervening their functions by therapeutics.
            </p>
            <p>
              We apply various biophysical and biochemical methods, as well as other powerful structural tools such as
              cryo-EM and Mass Spectrometry through collaboration, to achieve our goals.
            </p>
          </div>
        </section>

        <section className="grid gap-10 border-b border-border py-16 lg:grid-cols-12" aria-labelledby="mito">
          <div className="lg:col-span-5">
            <p className="font-mono text-sm text-accent">01</p>
            <h2 id="mito" className="mt-2 text-3xl sm:text-4xl">
              Mitochondrial AAA proteases
            </h2>
            <div className="prose-body mt-6 space-y-5">
              <p>
                Mitochondria is the &ldquo;power plant&rdquo; of eukaryotic cells, and plays prominent roles in a number of
                metabolic and signalling pathways. Functions of mitochondria rely on proteostasis in the organelle which is
                maintained via an intricate network of mitochondrial protein degradation machines (Fig. 1).
              </p>
              <p>
                Among these proteases, there are two AAA proteases (i-AAA and m-AAA, in dashed boxes) that play essential
                roles in mitochondrial homeostasis. They provide surveillance on both surfaces of the mitochondrial inner
                membrane by removing damaged/misfolded proteins. They also regulate mitochondrial biosynthesis, metabolism
                and dynamics by specific proteolysis.
              </p>
              <p>
                Our work seek to gain structural and dynamic insights on these two proteases and unravel mechanistic details
                about how they function.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-10">
            <Figure
              src={mitochondrialProteases}
              alt="Diagram of the network of mitochondrial protein degradation machines, with the i-AAA and m-AAA proteases in dashed boxes"
              label="Fig. 1"
              caption="Mitochondrial protein degradation machines."
            />
          </div>
        </section>

        <section className="grid gap-10 py-16 lg:grid-cols-12" aria-labelledby="aaa">
          <div className="lg:order-2 lg:col-span-5">
            <p className="font-mono text-sm text-accent">02</p>
            <h2 id="aaa" className="mt-2 text-3xl sm:text-4xl">
              AAA+ ATPases
            </h2>
            <div className="prose-body mt-6 space-y-5">
              <p>
                AAA+ ATPases are a versatile class of molecular machines which transform chemical energy of ATP hydrolysis
                to mechanical forces in order to remodel substrates and achieve various cellular functions.
              </p>
              <p>
                We are currently interested in exploring the category of AAA+ proteins that are involved in unfolding protein
                substrates and preparing them for proteolysis, such as VAT (see{' '}
                <Link to="/publications" className="link-inline">
                  publications 12, 13
                </Link>
                ) and p97 (see{' '}
                <Link to="/publications" className="link-inline">
                  publication 19
                </Link>
                ).
              </p>
              <p>
                We would like to understand the interplay between these molecular motors and their substrates as well as
                their cofactors using NMR and various other techniques.
              </p>
            </div>
          </div>
          <div className="lg:order-1 lg:col-span-7 lg:pt-10">
            <Figure
              src={p97Figure}
              alt="p97 hexamer in ADP-bound (NTD down) and ATP-bound (NTD up) states, with methyl-TROSY NMR spectra of wild-type and mutant p97"
              label="Fig. 2"
              caption="The p97 N-terminal domains switch between “down” (ADP-bound) and “up” (ATP-bound) conformations, read out by methyl-TROSY NMR."
            />
          </div>
        </section>

        <section className="surface mt-4 flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl sm:text-3xl">Want to work on these questions?</h2>
            <p className="mt-2 text-muted-foreground">We are recruiting undergraduate, MSc and PhD students.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">
              Join the lab <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/publications" className="btn btn-outline">
              Read our papers
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
