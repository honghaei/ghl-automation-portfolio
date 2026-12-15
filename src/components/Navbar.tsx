import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import avatar from '../assets/charles-avatar.png'
import './Navbar.css'
import { portfolioCaseVisitKey } from './PortfolioScrollMemory'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navWrap = useRef<HTMLElement>(null)
  useEffect(() => {
    const nav = navWrap.current
    if (!nav) return
    const measure = () => document.documentElement.style.setProperty('--portfolio-nav-clearance', `${Math.ceil(nav.getBoundingClientRect().height) + 8}px`)
    measure()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(nav)
    window.addEventListener('resize', measure)
    return () => {observer?.disconnect();window.removeEventListener('resize', measure)}
  }, [])
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)
  const onNavigate = () => {
    closeMenu()
    try { window.sessionStorage.removeItem(portfolioCaseVisitKey) } catch { /* storage unavailable */ }
  }

  const isProjectPage =
    location.pathname === '/work' ||
    location.pathname.startsWith('/project/') ||
    location.pathname.startsWith('/projects/') ||
    location.pathname.startsWith('/ghl-project/') ||
    location.pathname.startsWith('/funnel/')

  const [visibleSection, setVisibleSection] = useState(location.hash.slice(1) || 'home')
  useEffect(() => {
    if (location.pathname !== '/') return
    let frame = 0
    const update = () => {
      frame = 0
      const threshold = (navWrap.current?.getBoundingClientRect().bottom ?? 100) + Math.min(window.innerHeight * .25, 180)
      const sections = ['services','projects','about','faqs','contact']
      let current = 'home'
      for (const id of sections) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= threshold) current = id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact'
      setVisibleSection(current)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    // Wait until the route's scroll restoration has run, then track the actual viewport.
    schedule()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return () => {window.cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
  }, [location.pathname,location.hash,location.key])

  const isActive = (section: string) => {
    if (isProjectPage) {
      return section === 'projects'
    }

    return visibleSection === section
  }

  const navClass = (section: string) =>
    `portfolio-nav-link${isActive(section) ? ' is-active' : ''}`

  return (
    <header className="portfolio-navbar-wrap" ref={navWrap}>
      <nav className="portfolio-navbar" aria-label="Primary navigation" onClick={e=>{if((e.target as Element).closest('a'))onNavigate()}}>
        <Link className="portfolio-brand" to="/#home" onClick={onNavigate}>
          <span className="portfolio-avatar-shell">
            <img
              className="portfolio-avatar"
              src={avatar}
              alt="Charles Jacob Lat avatar"
            />
          </span>

          <span className="portfolio-brand-copy">
            <span className="portfolio-brand-name">Charles Jacob Lat</span>
            <span className="portfolio-brand-role">
              Automation · GHL · Web & App Development
            </span>
          </span>
        </Link>

        <div className="portfolio-nav-links">
          <Link className={navClass('home')} aria-current={isActive('home') ? 'page' : undefined} to="/#home">
            Home
          </Link>

          <Link className={navClass('about')} aria-current={isActive('about') ? 'page' : undefined} to="/#about">
            About
          </Link>

          <Link className={navClass('projects')} aria-current={isActive('projects') ? 'page' : undefined} to="/work">
            Projects
          </Link>

          <Link className={navClass('services')} aria-current={isActive('services') ? 'page' : undefined} to="/#services">
            Services
          </Link>

          <Link className={navClass('faqs')} aria-current={isActive('faqs') ? 'page' : undefined} to="/#faqs">
            FAQs
          </Link>
        </div>

        <Link className={`portfolio-contact-link${isActive('contact') ? ' is-active' : ''}`} to="/#contact" aria-current={isActive('contact') ? 'page' : undefined}>
          Contact Me
          <span className="portfolio-contact-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>

        <button
          className="portfolio-mobile-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </nav>

      <div
        className={`portfolio-mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <Link to="/#home" onClick={onNavigate} className={navClass('home')} aria-current={isActive('home') ? 'page' : undefined}>
          Home
        </Link>
        <Link to="/#about" onClick={onNavigate} className={navClass('about')} aria-current={isActive('about') ? 'page' : undefined}>
          About
        </Link>
        <Link to="/work" onClick={onNavigate} className={navClass('projects')} aria-current={isActive('projects') ? 'page' : undefined}>
          Projects
        </Link>
        <Link to="/#services" onClick={onNavigate} className={navClass('services')} aria-current={isActive('services') ? 'page' : undefined}>
          Services
        </Link>
        <Link to="/#faqs" onClick={onNavigate} className={navClass('faqs')} aria-current={isActive('faqs') ? 'page' : undefined}>
          FAQs
        </Link>

        <Link
          className={`portfolio-mobile-contact${isActive('contact') ? ' is-active' : ''}`}
          aria-current={isActive('contact') ? 'page' : undefined}
          to="/#contact"
          onClick={onNavigate}
        >
          Contact Me ↗
        </Link>
      </div>
    </header>
  )
}
