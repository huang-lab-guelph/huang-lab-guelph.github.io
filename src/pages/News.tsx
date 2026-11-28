import { ArrowUpRight } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { formatNewsDate } from '@/lib/format'
import type { NewsItem } from '@/types'
import newsData from '@/data/news.json'

const news = newsData as NewsItem[]
const years = [...new Set(news.map((n) => n.date.slice(0, 4)))]

export default function News() {
  return (
    <>
      <PageHeader
        eyebrow="News"
        title="Lab news"
        intro="Awards, defences, papers, talks and new faces, from the lab's founding at Guelph in 2020 to today."
      />
      <div className="page-container py-16 sm:py-20">
        <nav aria-label="Jump to year" className="mb-14 flex flex-wrap gap-2">
          {years.map((y) => (
            <a key={y} href={`#news-${y}`} onClick={(e) => { e.preventDefault(); document.getElementById(`news-${y}`)?.scrollIntoView({ behavior: 'smooth' }) }} className="tag hover:border-primary/40 hover:text-primary">
              {y}
            </a>
          ))}
        </nav>
        <div className="space-y-16">
          {years.map((y) => (
            <section key={y} id={`news-${y}`} aria-labelledby={`news-${y}-h`} className="grid scroll-mt-24 gap-6 lg:grid-cols-12">
              <h2 id={`news-${y}-h`} className="font-serif text-5xl tabular-nums text-foreground/90 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
                {y}
              </h2>
              <ol className="divide-y divide-border border-t border-border lg:col-span-9">
                {news
                  .filter((n) => n.date.startsWith(y))
                  .map((item) => (
                    <li key={item.id} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8">
                      <time dateTime={item.date} className="pt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                        {formatNewsDate(item.date, 'short')}
                      </time>
                      <div>
                        <h3 className="text-xl leading-snug">{item.title}</h3>
                        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{item.content}</p>
                        {item.link && (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3">
                            Read more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
