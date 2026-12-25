import { ArrowDown, ArrowUpRight } from 'lucide-react'

import ActionLink from '../../components/ui/ActionLink'
import SocialLinks from '../../components/ui/SocialLinks'
import { profile } from '../../data/profile'

import CodeWindow from './CodeWindow'
import styles from './cssModules/Hero.module.css'

function Hero() {
  const [greeting, wave] = profile.greeting.split(/(?=👋$)/u)

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.greeting}>
            {greeting}
            {wave && <span className={styles.wave} aria-hidden="true">{wave}</span>}
          </p>
          <h1 id="hero-title" className={styles.title}>
            I'm <span>{profile.name}</span>.
          </h1>

          <p className={styles.bio}>
            Based in <strong>{profile.location}</strong>, I'm a{' '}
            <strong>{profile.field}</strong> student at the{' '}
            <strong>{profile.university}</strong> and a startup co-founder.{' '}
            {profile.bio}
          </p>

          <div className={styles.actions}>
            <ActionLink href="#projects" icon={ArrowDown}>
              Explore My Work
            </ActionLink>
            <ActionLink href="#contact" variant="secondary" icon={ArrowUpRight}>
              Get in Touch
            </ActionLink>
          </div>

          <SocialLinks className={styles.socials} />
        </div>
        <CodeWindow />
      </div>
    </section>
  )
}

export default Hero
