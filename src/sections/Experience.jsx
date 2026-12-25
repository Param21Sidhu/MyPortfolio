import { ArrowDownRight } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { experience } from '../data/background'
import styles from './Background.module.css'

export default function Experience() {
  return (
    <section id="experience" className={`container ${styles.split} ${styles.experience}`}>
      <SectionHeading label="Experience">Teams I've worked with.</SectionHeading>
      <ol className={styles.timeline}>
        {experience.map(({ role, organization, description, project }) => (
          <li key={organization}>
            <span>{role}</span>
            <h3>{organization}</h3>
            <p>{description}</p>
            <a href={`#${project}`}>View {organization} <ArrowDownRight size={16} /></a>
          </li>
        ))}
      </ol>
    </section>
  )
}
