import { ArrowUpRight } from 'lucide-react'
import ActionLink from '../components/ui/ActionLink'
import { profile } from '../data/profile'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <h2>Let’s build <span>something.</span></h2>
        <p>Have a project in mind or a question about my work? Send me a message on LinkedIn.</p>
        <div className={styles.links}>
          <ActionLink href={profile.links.linkedin} icon={ArrowUpRight}>Connect on LinkedIn</ActionLink>
          <ActionLink href={profile.links.github} variant="secondary" icon={ArrowUpRight}>GitHub</ActionLink>
        </div>
      </div>
    </section>
  )
}
