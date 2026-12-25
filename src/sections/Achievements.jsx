import { Award } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { education } from '../data/background'
import styles from './Background.module.css'

export default function Achievements() {
  return (
    <section id="achievements" className={`container ${styles.split}`}>
      <SectionHeading label="Achievements">Academic recognition.</SectionHeading>
      <div className={styles.award}>
        <Award size={52} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h3>{education.recognition}</h3>
          <p>{education.university} · {education.year}</p>
        </div>
      </div>
    </section>
  )
}
