import styles from './cssModules/SocialLinks.module.css'
import { profile } from '../../data/profile'

function Github({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M9 22v-3.5c0-1 .2-1.8.8-2.4-4.3-.5-7-2.2-7-7 0-1.4.5-2.7 1.6-3.8C4 4 4.1 2.8 4.6 1.6c1.6 0 3.2.8 4.3 1.6a13 13 0 0 1 6.2 0c1.1-.8 2.7-1.6 4.3-1.6.5 1.2.6 2.4.2 3.7 1.1 1.1 1.6 2.4 1.6 3.8 0 4.8-2.7 6.5-7 7 .6.6.8 1.4.8 2.4V22" />
      <path d="M9 19c-5 1.5-4-2.5-7-3" />
    </svg>
  )
}

function Linkedin({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="2.3" />
      <path d="M2 8h4v14H2zM9 8h4v2c.9-1.6 2.5-2.4 4.3-2.4 3.6 0 4.7 2.3 4.7 6V22h-4v-7.7c0-2-.6-3-2.3-3-1.8 0-2.7 1.2-2.7 3.3V22H9z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', href: profile.links.github, Icon: Github },
  { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin },
]

function SocialLinks({ className = '', size = 22 }) {
  return (
    <div className={`${styles.socialLinks} ${className}`.trim()}>
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={size} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
