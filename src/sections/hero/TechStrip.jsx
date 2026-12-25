import { SiReact, SiJavascript, SiNextdotjs, SiNodedotjs, SiPostgresql, SiGit } from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import styles from './cssModules/TechStrip.module.css'

const technologies = [
  [SiReact, 'React', '#13aed6'],
  [SiJavascript, 'JavaScript', '#f5cb15'],
  [FaJava, 'Java', '#ed6337'],
  [SiNextdotjs, 'Next.js', 'var(--color-text)'],
  [SiNodedotjs, 'Node.js', '#54a646'],
  [SiPostgresql, 'PostgreSQL', '#4c8bbc'],
  [SiGit, 'Git', '#ee5636'],
]

export default function TechStrip() {
  return (
    <div className={styles.strip}>
      <ul className={`container ${styles.list}`} aria-label="Technologies I use">
        {technologies.map(([Icon, label, color]) => (
          <li key={label}>
            <Icon color={color} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
