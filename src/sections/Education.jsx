import { GraduationCap } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { education } from '../data/background'
import styles from './Background.module.css'

export default function Education() {
  return (
    <section id="education" className={`container ${styles.split}`}>
      <SectionHeading label="Education">{education.university}</SectionHeading>
      <div className={styles.study}>
        <h3><GraduationCap aria-hidden="true" />{education.program}</h3>
        <p>Expected graduation in {education.graduation}</p>
        <h4>Selected coursework</h4>
        <ul>{education.courses.map(course => <li key={course}>{course}</li>)}</ul>
      </div>
    </section>
  )
}
