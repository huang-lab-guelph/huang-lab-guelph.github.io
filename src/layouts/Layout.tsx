import { ReactNode } from 'react'
import { useMatch } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const isHome = useMatch('/')

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={isHome ? 'flex-grow' : 'flex-grow bg-titration-gradient'}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
