import { ReactNode, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import { navigation } from '@/lib/site'
import Footer from '../components/Footer'

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  // HashRouter keeps the scroll position between routes; start each page at the top,
  // and give each page its own document title.
  useEffect(() => {
    window.scrollTo(0, 0)
    const page = navigation.find((item) => item.href === pathname)?.name
    document.title = page ? `${page} | Huang Lab, University of Guelph` : 'Huang Lab | University of Guelph'
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}
