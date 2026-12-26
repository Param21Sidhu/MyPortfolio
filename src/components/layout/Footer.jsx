import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import styles from './cssModules/Footer.module.css'

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="/summary.html">Portfolio summary</a>
      <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  )
}
