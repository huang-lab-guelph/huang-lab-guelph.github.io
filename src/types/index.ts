export interface NewsItem {
  id: string
  /** ISO date: `YYYY-MM-DD`, or `YYYY-MM` when only the month is known */
  date: string
  title: string
  content: string
  link?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  category: 'leader' | 'graduate' | 'undergraduate' | 'alumni'
  bio: string
  detailedBio?: string
  education?: string[]
  research?: string
  image?: string
  email?: string
  startYear?: number
  degree?: string
  currentPosition?: string
}

export interface Publication {
  id: string
  number: number
  title: string
  authors: string
  journal: string
  year: number
  volume?: string
  pages?: string
  month?: string
  link?: string
  status?: 'accepted' | 'submitted' | 'published'
  resources?: { label: string; url: string }[]
}

export interface ResearchArea {
  id: string
  title: string
  description: string
  image?: string
}

export interface GalleryImage {
  id: number
  src: string
  caption: string
  alt: string
}

export interface GalleryCollection {
  id: number
  title: string
  description: string
  slug: string
  images: GalleryImage[]
}
