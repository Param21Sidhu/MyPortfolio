import { useState, useRef } from 'react'
import { Menu, X } from 'lucide-react'

import ThemeToggle from './ThemeToggle'
import { navigationLinks } from '../../data/navigation'

import styles from './cssModules/Header.module.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuButtonRef = useRef(null);

    function toggleMenu() {
        setIsMenuOpen((prevState) => !prevState);
    }
    
     function closeMenu() {
       setIsMenuOpen(false)
    }

    function handleKeyDown(event) {
        if(event.key === 'Escape' && isMenuOpen) {
            closeMenu();
            menuButtonRef.current?.focus();
        }
    }

    return(
        <header className={styles.header} onKeyDown={handleKeyDown}>
            <div className={`container ${styles.inner}`}>
                {/* {Logo} */}

                 <a
          href="#home"
          className={styles.logo}
          onClick={closeMenu}
        >
          {'< Paramveer />'}
        </a>

                {/* Theme and mobile controls */}

        <div className={styles.actions}>
          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="navigation"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

 {/* Navigation */}

        <nav
          id="navigation"
          aria-label="Main navigation"
          className={`${styles.nav} ${
            isMenuOpen ? styles.navOpen : ''
          }`}
        >
          <ul className={styles.navList}>
            {navigationLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={styles.navLink}
                  onClick={closeMenu}
                >
                  {link.label}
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