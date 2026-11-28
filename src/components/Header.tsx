import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { navigation } from '@/lib/site'


function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="6" className="fill-primary" />
      <path
        d="M4 23h5.5l1.6-3.2 1.4 3.2h2l1.2-11.5L17 23h2.3l1.3-6 1.3 6H28"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-sm px-1 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:inset-x-1 after:-bottom-[1px] after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-300 ${
    isActive ? 'text-foreground after:scale-x-100' : 'text-muted-foreground hover:text-foreground after:scale-x-0'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80' : 'border-transparent bg-background'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow">
        Skip to content
      </a>
      <nav className="page-container flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="group flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Huang Lab home">
          <BrandMark />
          <span className="leading-none">
            <span className="block font-serif text-xl font-medium tracking-tight text-foreground">Huang Lab</span>
            <span className="mt-1 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">University of Guelph</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={navLinkClass}>
              {item.name}
            </NavLink>
          ))}
          <span className="h-5 w-px bg-border" aria-hidden="true" />
          <ThemeToggle />
          <Link to="/contact" className="btn btn-primary px-4 py-2">
            Join the lab
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border lg:hidden">
          <div className="page-container flex flex-col py-3">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `border-b border-border/60 py-3 font-serif text-xl last:border-0 ${isActive ? 'text-primary' : 'text-foreground'}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary mt-4 w-full">
              Join the lab
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
