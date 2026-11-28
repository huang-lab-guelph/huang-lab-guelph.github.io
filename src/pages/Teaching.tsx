import { ArrowUpRight } from 'lucide-react'
import PageHeader from '@/components/PageHeader'

const courses = [
  {
    code: 'CHEM*3430',
    title: 'Analytical Chemistry II: Instrumental Analysis',
    credits: '0.50 credits',
    format: 'Lecture 3 h · Lab 3 h per week',
    description:
      'Introduction to modern methods of instrumental analysis in analytical chemistry. Focus on trace analysis with methods for identifying, separating, and quantifying trace substances in various states of matter. Develops strong laboratory practices alongside understanding of instrumental chemical analysis principles.',
    prerequisites: 'CHEM*2400 or CHEM*2480',
  },
]

export default function Teaching() {
  return (
    <>
      <PageHeader
        eyebrow="Teaching"
        title="Teaching"
        intro="Courses taught by Dr. Rui Huang in the Department of Chemistry at the University of Guelph."
      />
      <div className="page-container py-16 sm:py-20">
        <ul className="divide-y divide-border border-y border-border">
          {courses.map((c) => (
            <li key={c.code} className="grid gap-6 py-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="font-mono text-sm font-medium text-primary">{c.code}</p>
                <p className="mt-2 font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
                  {c.credits}
                  <br />
                  {c.format}
                </p>
              </div>
              <div className="lg:col-span-9">
                <h2 className="text-3xl leading-tight">{c.title}</h2>
                <p className="prose-body mt-4 max-w-3xl">{c.description}</p>
                <p className="mt-4 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Prerequisites:</span> {c.prerequisites}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <a href="https://uoguelph.courses/professor/2761568" target="_blank" rel="noopener noreferrer" className="link-arrow mt-8">
          Course reviews on uoguelph.courses <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </>
  )
}
