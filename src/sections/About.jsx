import { GraduationCap, Medal, Rocket } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { education } from '../data/background'
import styles from './Background.module.css'

const highlights = [
  [GraduationCap, education.graduation, 'Expected graduation'],
  [Medal, education.recognition, education.year],
  [Rocket, profile.startup, 'Co-founder'],
]

export default function About() {
  return (
    <section id="about" className="container">
      <div className={styles.split}>
        <SectionHeading label="About me">From circuits to software.</SectionHeading>
        <div className={styles.story}>
          <p>I like following a problem all the way through a system. Sometimes that means figuring out how a rover responds to a command. Other times it means deciding what a shopper should see when they open Cloots.</p>
          <p>At UNB, I get to work on both sides of that divide. Building a startup alongside my degree has also taught me to ask a simpler question first. Who will use this, and what will it help them do?</p>
        </div>
      </div>
      <dl className={styles.highlights}>
        {highlights.map(([Icon, value, label]) => (
          <div key={value}>
            <dt><Icon aria-hidden="true" />{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
