import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { navigationLinks } from '../../data/navigation'
import styles from './cssModules/Header.module.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = navigationLinks.map(({ id }) => document.getElementById(id)).filter(Boolean)
    function updateActive() {
      const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 140)
      setActive(atEnd ? 'contact' : current?.id)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    function dismiss(event) {
      if (!header.current.contains(event.target)) setIsMenuOpen(false)
    }
    const desktop = matchMedia('(min-width: 961px)')
    const close = () => setIsMenuOpen(false)
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [isMenuOpen])

  function handleKeyDown(event) {
    if (isMenuOpen && event.key === 'Escape') {
      setIsMenuOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header ref={header} className={styles.header} onKeyDown={handleKeyDown}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo} onClick={() => setIsMenuOpen(false)}>
          &lt;<span>Paramveer</span> /&gt;
        </a>
        <div className={styles.actions}>
          <ThemeToggle />
          <button ref={toggle} type="button" className={styles.menuButton}
            onClick={() => setIsMenuOpen(open => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen} aria-controls="navigation">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            {navigationLinks.map(({ id, href, label }) => (
              <li key={id}>
                <a href={href} className={styles.navLink}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={() => setIsMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
