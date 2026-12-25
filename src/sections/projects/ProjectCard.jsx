import { ArrowUpRight } from 'lucide-react'
import ProjectArt from './ProjectArt'
import styles from './Projects.module.css'

export function Tags({ items }) {
  return (
    <ul className={styles.tags}>
      {items.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
  )
}

export default function ProjectCard({ project, onOpen }) {
  const { id, title, category, summary, tags, featured } = project
  return (
    <article id={id} className={styles.card} data-featured={featured}>
      <ProjectArt id={id} />
      <div className={styles.copy}>
        <span>{category}</span>
        <h3>{title}</h3>
        <p>{summary}</p>
        <Tags items={tags} />
        <button type="button" onClick={() => onOpen(project)}
          aria-haspopup="dialog" aria-label={`View project: ${title}`}>
          View project <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
