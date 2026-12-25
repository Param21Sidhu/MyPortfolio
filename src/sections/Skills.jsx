import SectionHeading from '../components/ui/SectionHeading'
import { skillGroups } from '../data/background'
import styles from './Background.module.css'

export default function Skills() {
  return (
    <section id="skills" className={styles.surface}>
      <div className="container">
        <SectionHeading label="Skills">My technical toolkit.</SectionHeading>
        <div className={styles.skills}>
          {skillGroups.map(({ Icon, title, items }) => (
            <div key={title}>
              <Icon aria-hidden="true" size={28} />
              <h3>{title}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
