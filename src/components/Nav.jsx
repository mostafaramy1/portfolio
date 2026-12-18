import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks.js'
import { profile } from '../data.js'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'path', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
const IDS = LINKS.map((l) => l.id)

export default function Nav() {
  const active = useActiveSection(IDS)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo">MR</span>
          <span className="nav__name">mostafa ramy</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              <span className="mono">0{i + 1}.</span>{l.label}
            </a>
          ))}
        </nav>

        <div className="nav__meta">
          <a className="btn btn--sm" href={profile.cv} download>CV</a>
          <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
